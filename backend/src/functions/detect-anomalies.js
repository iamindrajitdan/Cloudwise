const AnomalyDetector = require('../utils/anomaly-detector');
const dynamodb = require('../utils/dynamodb');
const notifier = require('../utils/notifier');
const { v4: uuidv4 } = require('uuid');

exports.handler = async (event) => {
  try {
    // Fetch recent cost data from DynamoDB
    const recentCosts = await dynamodb.scan(
      process.env.DYNAMODB_TABLE_COSTS,
      'timestamp > :thirtyDaysAgo',
      { ':thirtyDaysAgo': new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString() }
    );

    if (!recentCosts || recentCosts.length === 0) {
      return {
        statusCode: 200,
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
        body: JSON.stringify({ success: true, data: [], message: 'Insufficient data for anomaly detection' })
      };
    }

    // Group by provider
    const costsByProvider = {};
    recentCosts.forEach(record => {
      if (record.data) {
        record.data.forEach(item => {
          if (!costsByProvider[item.provider]) {
            costsByProvider[item.provider] = [];
          }
          costsByProvider[item.provider].push(item);
        });
      }
    });

    const detector = new AnomalyDetector(parseInt(process.env.ANOMALY_THRESHOLD_PERCENT || '20'));
    const allAnomalies = [];

    // Detect anomalies for each provider
    for (const [provider, costs] of Object.entries(costsByProvider)) {
      const anomalies = detector.detectAnomalies(costs);
      
      for (const anomaly of anomalies) {
        const anomalyRecord = {
          id: uuidv4(),
          ...anomaly,
          timestamp: new Date().toISOString(),
          acknowledged: false
        };

        // Store in DynamoDB
        await dynamodb.put(process.env.DYNAMODB_TABLE_ALERTS, anomalyRecord);

        // Send notifications
        await notifier.sendSlackAlert(anomaly);

        allAnomalies.push(anomalyRecord);
      }
    }

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
      body: JSON.stringify({
        success: true,
        data: allAnomalies,
        summary: {
          totalAnomalies: allAnomalies.length,
          bySeverity: {
            Critical: allAnomalies.filter(a => a.severity === 'Critical').length,
            High: allAnomalies.filter(a => a.severity === 'High').length,
            Medium: allAnomalies.filter(a => a.severity === 'Medium').length,
            Low: allAnomalies.filter(a => a.severity === 'Low').length
          }
        }
      })
    };
  } catch (error) {
    console.error('Error detecting anomalies:', error);
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
      body: JSON.stringify({ success: false, error: error.message })
    };
  }
};
