// ============================================================================
// GET COSTS - Fetch AWS cost data from Cost Explorer API
// ============================================================================
// Endpoint: GET /costs
// Query params: startDate, endDate, granularity (DAILY/MONTHLY)
// Returns: Aggregated AWS cost data by service
// ============================================================================

const AWSProvider = require('../utils/providers/aws-provider');
const dynamodb = require('../utils/dynamodb');
const { subDays, startOfDay } = require('date-fns');

const awsProvider = new AWSProvider();

exports.handler = async (event) => {
  try {
    const { startDate, endDate, granularity = 'DAILY' } = event.queryStringParameters || {};

    // Default to last 30 days if no dates provided
    const start = startDate ? new Date(startDate) : subDays(startOfDay(new Date()), 30);
    const end = endDate ? new Date(endDate) : startOfDay(new Date());

    // Fetch AWS cost data
    const costData = await awsProvider.fetchCosts(start, end, granularity);

    // Cache results in DynamoDB for faster subsequent queries
    await dynamodb.put(process.env.DYNAMODB_TABLE_COSTS, {
      id: `costs-${Date.now()}`,
      timestamp: new Date().toISOString(),
      data: costData
    });

    // Calculate summary
    const totalCost = costData.reduce((sum, item) => sum + item.totalCost, 0);

    return {
      statusCode: 200,
      headers: { 
        'Content-Type': 'application/json', 
        'Access-Control-Allow-Origin': '*' 
      },
      body: JSON.stringify({
        success: true,
        data: costData,
        summary: {
          totalCost: parseFloat(totalCost.toFixed(2)),
          provider: 'AWS',
          dateRange: { 
            start: start.toISOString(), 
            end: end.toISOString() 
          }
        }
      })
    };
  } catch (error) {
    console.error('Error fetching AWS costs:', error);
    return {
      statusCode: 500,
      headers: { 
        'Content-Type': 'application/json', 
        'Access-Control-Allow-Origin': '*' 
      },
      body: JSON.stringify({ 
        success: false, 
        error: error.message 
      })
    };
  }
};
