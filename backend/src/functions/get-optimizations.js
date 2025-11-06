// ============================================================================
// GET OPTIMIZATIONS - AWS cost optimization recommendations
// ============================================================================
// Endpoint: GET /optimizations
// Returns: Idle resources, right-sizing, and savings opportunities
// ============================================================================

const AWSProvider = require('../utils/providers/aws-provider');
const dynamodb = require('../utils/dynamodb');
const { v4: uuidv4 } = require('uuid');

const awsProvider = new AWSProvider();

exports.handler = async (event) => {
  try {
    const recommendations = [];

    // Fetch idle resources (EC2, EBS, RDS)
    const idleResources = await awsProvider.getIdleResources();
    idleResources.forEach(resource => {
      recommendations.push({
        id: uuidv4(),
        type: 'idle_resource',
        provider: 'AWS',
        ...resource,
        potentialSavings: resource.monthlyCost,
        priority: resource.utilizationPercent < 5 ? 'High' : 'Medium'
      });
    });

    // Fetch right-sizing recommendations
    const rightSizing = await awsProvider.getRightSizingRecommendations();
    rightSizing.forEach(rec => {
      recommendations.push({
        id: uuidv4(),
        type: 'right_sizing',
        provider: 'AWS',
        ...rec,
        potentialSavings: rec.estimatedMonthlySavings,
        priority: rec.estimatedMonthlySavings > 50 ? 'High' : 'Medium'
      });
    });

    // Store recommendations in DynamoDB
    for (const rec of recommendations) {
      await dynamodb.put(process.env.DYNAMODB_TABLE_RECOMMENDATIONS, {
        ...rec,
        timestamp: new Date().toISOString()
      });
    }

    const totalSavings = recommendations.reduce((sum, rec) => sum + rec.potentialSavings, 0);

    return {
      statusCode: 200,
      headers: { 
        'Content-Type': 'application/json', 
        'Access-Control-Allow-Origin': '*' 
      },
      body: JSON.stringify({
        success: true,
        data: recommendations,
        summary: {
          totalRecommendations: recommendations.length,
          totalPotentialSavings: parseFloat(totalSavings.toFixed(2)),
          byType: {
            idle_resource: recommendations.filter(r => r.type === 'idle_resource').length,
            right_sizing: recommendations.filter(r => r.type === 'right_sizing').length
          }
        }
      })
    };
  } catch (error) {
    console.error('Error fetching optimizations:', error);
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
