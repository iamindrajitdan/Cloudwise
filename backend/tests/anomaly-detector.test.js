const AnomalyDetector = require('../src/utils/anomaly-detector');

describe('AnomalyDetector', () => {
  let detector;

  beforeEach(() => {
    detector = new AnomalyDetector(20);
  });

  test('should detect cost spike anomaly', () => {
    const costData = [
      { date: '2024-01-01', provider: 'AWS', totalCost: 100 },
      { date: '2024-01-02', provider: 'AWS', totalCost: 105 },
      { date: '2024-01-03', provider: 'AWS', totalCost: 102 },
      { date: '2024-01-04', provider: 'AWS', totalCost: 150 }
    ];

    const anomalies = detector.detectAnomalies(costData);
    
    expect(anomalies).toHaveLength(1);
    expect(anomalies[0].severity).toBe('Medium');
    expect(parseFloat(anomalies[0].deviation)).toBeGreaterThan(20);
  });

  test('should not detect anomaly within threshold', () => {
    const costData = [
      { date: '2024-01-01', provider: 'AWS', totalCost: 100 },
      { date: '2024-01-02', provider: 'AWS', totalCost: 105 },
      { date: '2024-01-03', provider: 'AWS', totalCost: 102 },
      { date: '2024-01-04', provider: 'AWS', totalCost: 110 }
    ];

    const anomalies = detector.detectAnomalies(costData);
    
    expect(anomalies).toHaveLength(0);
  });

  test('should forecast future costs', () => {
    const costData = [
      { date: '2024-01-01', totalCost: 100 },
      { date: '2024-01-02', totalCost: 110 },
      { date: '2024-01-03', totalCost: 120 }
    ];

    const forecast = detector.forecastCost(costData, 7);
    
    expect(forecast).toBeDefined();
    expect(forecast.forecastedCost).toBeGreaterThan(0);
    expect(forecast.method).toBe('linear_regression');
  });
});
