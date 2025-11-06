class AnomalyDetector {
  constructor(thresholdPercent = 20) {
    this.thresholdPercent = thresholdPercent;
  }

  detectAnomalies(costData) {
    if (costData.length < 7) return [];

    const anomalies = [];
    const baseline = this.calculateBaseline(costData.slice(0, -1));

    const latestCost = costData[costData.length - 1].totalCost;
    const deviation = ((latestCost - baseline) / baseline) * 100;

    if (Math.abs(deviation) > this.thresholdPercent) {
      anomalies.push({
        date: costData[costData.length - 1].date,
        provider: costData[costData.length - 1].provider,
        actualCost: latestCost,
        expectedCost: baseline,
        deviation: deviation.toFixed(2),
        severity: this.getSeverity(Math.abs(deviation)),
        message: `Cost ${deviation > 0 ? 'spike' : 'drop'} detected: ${Math.abs(deviation).toFixed(1)}% deviation from baseline`
      });
    }

    return anomalies;
  }

  calculateBaseline(historicalData) {
    const sum = historicalData.reduce((acc, item) => acc + item.totalCost, 0);
    return sum / historicalData.length;
  }

  getSeverity(deviationPercent) {
    if (deviationPercent > 50) return 'Critical';
    if (deviationPercent > 30) return 'High';
    if (deviationPercent > 20) return 'Medium';
    return 'Low';
  }

  forecastCost(historicalData, daysAhead = 30) {
    if (historicalData.length < 2) return null;

    const xValues = historicalData.map((_, i) => i);
    const yValues = historicalData.map(d => d.totalCost);

    const { slope, intercept } = this.linearRegression(xValues, yValues);
    const forecastX = historicalData.length + daysAhead - 1;
    const forecastedCost = slope * forecastX + intercept;

    return {
      forecastedCost: Math.max(0, forecastedCost),
      confidence: this.calculateConfidence(historicalData),
      method: 'linear_regression'
    };
  }

  linearRegression(x, y) {
    const n = x.length;
    const sumX = x.reduce((a, b) => a + b, 0);
    const sumY = y.reduce((a, b) => a + b, 0);
    const sumXY = x.reduce((acc, xi, i) => acc + xi * y[i], 0);
    const sumX2 = x.reduce((acc, xi) => acc + xi * xi, 0);

    const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
    const intercept = (sumY - slope * sumX) / n;

    return { slope, intercept };
  }

  calculateConfidence(data) {
    const variance = this.calculateVariance(data.map(d => d.totalCost));
    return variance < 100 ? 'High' : variance < 500 ? 'Medium' : 'Low';
  }

  calculateVariance(values) {
    const mean = values.reduce((a, b) => a + b, 0) / values.length;
    const squaredDiffs = values.map(v => Math.pow(v - mean, 2));
    return squaredDiffs.reduce((a, b) => a + b, 0) / values.length;
  }
}

module.exports = AnomalyDetector;
