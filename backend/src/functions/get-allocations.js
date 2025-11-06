const AWSProvider = require('../utils/providers/aws-provider');
const { subDays, startOfDay } = require('date-fns');

exports.handler = async (event) => {
  try {
    const { tagKey = 'Project', startDate, endDate } = event.queryStringParameters || {};

    const start = startDate ? new Date(startDate) : subDays(startOfDay(new Date()), 30);
    const end = endDate ? new Date(endDate) : startOfDay(new Date());

    const awsProvider = new AWSProvider();
    const costsByTag = await awsProvider.fetchCostsByTag(start, end, tagKey);

    // Aggregate by tag value
    const allocations = {};
    costsByTag.forEach(dayData => {
      dayData.costs.forEach(cost => {
        const tagValue = cost.service || 'Untagged';
        if (!allocations[tagValue]) {
          allocations[tagValue] = { tagValue, totalCost: 0, breakdown: [] };
        }
        allocations[tagValue].totalCost += cost.amount;
        allocations[tagValue].breakdown.push({
          date: dayData.date,
          amount: cost.amount
        });
      });
    });

    const allocationArray = Object.values(allocations).sort((a, b) => b.totalCost - a.totalCost);

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
      body: JSON.stringify({
        success: true,
        data: allocationArray,
        summary: {
          tagKey,
          totalAllocations: allocationArray.length,
          totalCost: allocationArray.reduce((sum, a) => sum + a.totalCost, 0),
          dateRange: { start: start.toISOString(), end: end.toISOString() }
        }
      })
    };
  } catch (error) {
    console.error('Error fetching allocations:', error);
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
      body: JSON.stringify({ success: false, error: error.message })
    };
  }
};
