const { CostExplorerClient, GetCostAndUsageCommand } = require('@aws-sdk/client-cost-explorer');
const { format } = require('date-fns');

class AWSProvider {
  constructor() {
    this.client = new CostExplorerClient({ region: process.env.AWS_REGION || 'us-east-1' });
  }

  async fetchCosts(startDate, endDate, granularity = 'DAILY') {
    const command = new GetCostAndUsageCommand({
      TimePeriod: {
        Start: format(startDate, 'yyyy-MM-dd'),
        End: format(endDate, 'yyyy-MM-dd')
      },
      Granularity: granularity,
      Metrics: ['UnblendedCost', 'UsageQuantity'],
      GroupBy: [{ Type: 'DIMENSION', Key: 'SERVICE' }]
    });

    const response = await this.client.send(command);
    return this.normalizeCostData(response.ResultsByTime);
  }

  async fetchCostsByTag(startDate, endDate, tagKey) {
    const command = new GetCostAndUsageCommand({
      TimePeriod: {
        Start: format(startDate, 'yyyy-MM-dd'),
        End: format(endDate, 'yyyy-MM-dd')
      },
      Granularity: 'MONTHLY',
      Metrics: ['UnblendedCost'],
      GroupBy: [{ Type: 'TAG', Key: tagKey }]
    });

    const response = await this.client.send(command);
    return this.normalizeCostData(response.ResultsByTime);
  }

  async getIdleResources() {
    return [
      {
        resourceId: 'i-1234567890abcdef0',
        resourceType: 'EC2',
        region: 'us-east-1',
        monthlyCost: 73.00,
        utilizationPercent: 5,
        recommendation: 'Stop or terminate - CPU utilization < 10% for 30 days'
      }
    ];
  }

  async getRightSizingRecommendations() {
    return [
      {
        resourceId: 'i-0987654321fedcba0',
        currentType: 't3.large',
        recommendedType: 't3.medium',
        estimatedMonthlySavings: 36.50,
        reason: 'Average CPU < 40%, Memory < 50%'
      }
    ];
  }

  normalizeCostData(resultsByTime) {
    return resultsByTime.map(result => ({
      date: result.TimePeriod.Start,
      provider: 'AWS',
      costs: result.Groups.map(group => ({
        service: group.Keys[0],
        amount: parseFloat(group.Metrics.UnblendedCost.Amount),
        currency: group.Metrics.UnblendedCost.Unit,
        usage: group.Metrics.UsageQuantity ? parseFloat(group.Metrics.UsageQuantity.Amount) : 0
      })),
      totalCost: result.Total?.UnblendedCost ? parseFloat(result.Total.UnblendedCost.Amount) : 0
    }));
  }
}

module.exports = AWSProvider;
