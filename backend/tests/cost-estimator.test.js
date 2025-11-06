const CostEstimator = require('../src/utils/cost-estimator');

describe('CostEstimator', () => {
  let estimator;

  beforeEach(() => {
    estimator = new CostEstimator();
  });

  test('should estimate AWS EC2 cost', () => {
    const estimate = estimator.estimate({
      provider: 'aws',
      resourceType: 'ec2',
      instanceType: 't3.medium',
      region: 'us-east-1',
      hoursPerMonth: 730,
      quantity: 1
    });

    expect(estimate.estimatedMonthlyCost).toBeCloseTo(30.37, 2);
    expect(estimate.provider).toBe('aws');
    expect(estimate.currency).toBe('USD');
  });

  test('should estimate with multiple instances', () => {
    const estimate = estimator.estimate({
      provider: 'aws',
      resourceType: 'ec2',
      instanceType: 't3.small',
      region: 'us-east-1',
      hoursPerMonth: 730,
      quantity: 3
    });

    expect(estimate.estimatedMonthlyCost).toBeCloseTo(45.54, 2);
  });

  test('should compare providers', () => {
    const comparisons = estimator.compareProviders({
      resourceType: 'ec2',
      instanceType: 't3.small',
      region: 'us-east-1',
      hoursPerMonth: 730
    });

    expect(comparisons.length).toBeGreaterThan(0);
    expect(comparisons[0].estimatedMonthlyCost).toBeLessThanOrEqual(
      comparisons[comparisons.length - 1].estimatedMonthlyCost
    );
  });

  test('should throw error for unsupported provider', () => {
    expect(() => {
      estimator.estimate({
        provider: 'invalid',
        resourceType: 'ec2',
        instanceType: 't3.small'
      });
    }).toThrow('Unsupported provider');
  });
});
