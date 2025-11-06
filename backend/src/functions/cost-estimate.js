const CostEstimator = require('../utils/cost-estimator');

exports.handler = async (event) => {
  try {
    const body = JSON.parse(event.body || '{}');
    const { provider, resourceType, instanceType, region, hoursPerMonth, quantity, compare } = body;

    if (!provider || !resourceType || !instanceType) {
      return {
        statusCode: 400,
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
        body: JSON.stringify({
          success: false,
          error: 'Missing required parameters: provider, resourceType, instanceType'
        })
      };
    }

    const estimator = new CostEstimator();

    if (compare) {
      // Compare across providers
      const comparisons = estimator.compareProviders({
        resourceType,
        instanceType,
        region,
        hoursPerMonth,
        quantity
      });

      return {
        statusCode: 200,
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
        body: JSON.stringify({
          success: true,
          data: comparisons,
          recommendation: comparisons[0]
        })
      };
    }

    // Single provider estimate
    const estimate = estimator.estimate({
      provider,
      resourceType,
      instanceType,
      region,
      hoursPerMonth,
      quantity
    });

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
      body: JSON.stringify({ success: true, data: estimate })
    };
  } catch (error) {
    console.error('Error estimating cost:', error);
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
      body: JSON.stringify({ success: false, error: error.message })
    };
  }
};
