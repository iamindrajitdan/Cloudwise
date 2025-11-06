const pricingData = {
  aws: {
    ec2: {
      't3.micro': { hourly: 0.0104, monthly: 7.59 },
      't3.small': { hourly: 0.0208, monthly: 15.18 },
      't3.medium': { hourly: 0.0416, monthly: 30.37 },
      't3.large': { hourly: 0.0832, monthly: 60.74 },
      't3.xlarge': { hourly: 0.1664, monthly: 121.47 }
    },
    rds: {
      'db.t3.micro': { hourly: 0.017, monthly: 12.41 },
      'db.t3.small': { hourly: 0.034, monthly: 24.82 },
      'db.t3.medium': { hourly: 0.068, monthly: 49.64 }
    },
    s3: {
      storage: { perGB: 0.023 },
      requests: { per1000: 0.0004 }
    }
  },
  azure: {
    vm: {
      'B1s': { hourly: 0.0104, monthly: 7.59 },
      'B2s': { hourly: 0.0416, monthly: 30.37 },
      'D2s_v3': { hourly: 0.096, monthly: 70.08 }
    }
  },
  gcp: {
    compute: {
      'e2-micro': { hourly: 0.0084, monthly: 6.13 },
      'e2-small': { hourly: 0.0168, monthly: 12.26 },
      'e2-medium': { hourly: 0.0336, monthly: 24.53 }
    }
  }
};

class CostEstimator {
  estimate(params) {
    const { provider, resourceType, instanceType, region, hoursPerMonth = 730, quantity = 1 } = params;

    if (!pricingData[provider]) {
      throw new Error(`Unsupported provider: ${provider}`);
    }

    const providerPricing = pricingData[provider];
    const resourcePricing = providerPricing[resourceType];

    if (!resourcePricing) {
      throw new Error(`Unsupported resource type: ${resourceType}`);
    }

    const instancePricing = resourcePricing[instanceType];
    if (!instancePricing) {
      throw new Error(`Unsupported instance type: ${instanceType}`);
    }

    const hourlyCost = instancePricing.hourly;
    const estimatedMonthlyCost = hourlyCost * hoursPerMonth * quantity;

    return {
      provider,
      resourceType,
      instanceType,
      region,
      quantity,
      hoursPerMonth,
      hourlyCost,
      estimatedMonthlyCost: parseFloat(estimatedMonthlyCost.toFixed(2)),
      currency: 'USD',
      breakdown: {
        compute: estimatedMonthlyCost,
        storage: 0,
        network: 0
      }
    };
  }

  compareProviders(resourceSpec) {
    const providers = ['aws', 'azure', 'gcp'];
    const comparisons = [];

    providers.forEach(provider => {
      try {
        const estimate = this.estimate({ ...resourceSpec, provider });
        comparisons.push(estimate);
      } catch (error) {
        // Provider not supported for this resource
      }
    });

    return comparisons.sort((a, b) => a.estimatedMonthlyCost - b.estimatedMonthlyCost);
  }
}

module.exports = CostEstimator;
