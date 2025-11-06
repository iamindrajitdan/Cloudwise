const axios = require('axios');

class Notifier {
  async sendSlackAlert(anomaly) {
    if (!process.env.SLACK_WEBHOOK_URL) return;

    const message = {
      text: `🚨 Cost Anomaly Detected`,
      blocks: [
        {
          type: 'header',
          text: { type: 'plain_text', text: '🚨 Cost Anomaly Alert' }
        },
        {
          type: 'section',
          fields: [
            { type: 'mrkdwn', text: `*Provider:*\n${anomaly.provider}` },
            { type: 'mrkdwn', text: `*Severity:*\n${anomaly.severity}` },
            { type: 'mrkdwn', text: `*Deviation:*\n${anomaly.deviation}%` },
            { type: 'mrkdwn', text: `*Actual Cost:*\n$${anomaly.actualCost.toFixed(2)}` }
          ]
        },
        {
          type: 'section',
          text: { type: 'mrkdwn', text: anomaly.message }
        }
      ]
    };

    try {
      await axios.post(process.env.SLACK_WEBHOOK_URL, message);
    } catch (error) {
      console.error('Failed to send Slack notification:', error.message);
    }
  }

  async sendEmailAlert(anomaly, recipients) {
    // Simplified: Use AWS SES in production
    console.log(`Email alert sent to ${recipients.join(', ')}:`, anomaly);
  }
}

module.exports = new Notifier();
