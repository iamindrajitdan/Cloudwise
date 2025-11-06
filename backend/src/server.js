// ============================================================================
// CloudWise - Local Development Mock API Server (AWS-Only)
// ============================================================================
// Simulates AWS Lambda functions for local frontend development
// Run with: npm run dev
// Access at: http://localhost:3001
// ============================================================================

const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// ============================================================================
// MOCK AWS DATA
// ============================================================================

// Mock AWS cost data from Cost Explorer
const mockCosts = {
  success: true,
  data: [
    { date: '2024-01-01', provider: 'AWS', totalCost: 450, costs: [
      { service: 'EC2', amount: 250, currency: 'USD' },
      { service: 'S3', amount: 100, currency: 'USD' },
      { service: 'RDS', amount: 100, currency: 'USD' }
    ]},
    { date: '2024-01-02', provider: 'AWS', totalCost: 480, costs: [
      { service: 'EC2', amount: 270, currency: 'USD' },
      { service: 'S3', amount: 110, currency: 'USD' },
      { service: 'RDS', amount: 100, currency: 'USD' }
    ]},
    { date: '2024-01-03', provider: 'AWS', totalCost: 520, costs: [
      { service: 'EC2', amount: 300, currency: 'USD' },
      { service: 'S3', amount: 120, currency: 'USD' },
      { service: 'RDS', amount: 100, currency: 'USD' }
    ]}
  ],
  summary: { 
    totalCost: 1450, 
    provider: 'AWS',
    dateRange: { start: '2024-01-01', end: '2024-01-03' } 
  }
};

// Mock AWS optimization recommendations
const mockOptimizations = {
  success: true,
  data: [
    { 
      id: '1', 
      type: 'idle_resource',
      provider: 'AWS',
      resourceId: 'i-0123456789abcdef0',
      resourceType: 'EC2',
      region: 'us-east-1',
      monthlyCost: 73.00,
      utilizationPercent: 3,
      recommendation: 'Stop or terminate idle EC2 instance - CPU < 5% for 30 days',
      potentialSavings: 73.00,
      priority: 'High'
    },
    { 
      id: '2', 
      type: 'right_sizing',
      provider: 'AWS',
      resourceId: 'i-0987654321fedcba0',
      resourceType: 'EC2',
      region: 'us-east-1',
      currentType: 't3.large',
      recommendedType: 't3.medium',
      estimatedMonthlySavings: 30.37,
      reason: 'Average CPU: 25%, Memory: 40% - can downsize',
      potentialSavings: 30.37,
      priority: 'Medium'
    },
    {
      id: '3',
      type: 'idle_resource',
      provider: 'AWS',
      resourceId: 'vol-0123456789abcdef0',
      resourceType: 'EBS',
      region: 'us-west-2',
      monthlyCost: 10.00,
      utilizationPercent: 0,
      recommendation: 'Delete unattached EBS volume',
      potentialSavings: 10.00,
      priority: 'Medium'
    }
  ],
  summary: { 
    totalRecommendations: 3,
    totalPotentialSavings: 113.37,
    byType: { idle_resource: 2, right_sizing: 1 }
  }
};

// Mock AWS anomaly detection
const mockAnomalies = {
  success: true,
  data: [
    { 
      id: '1',
      date: '2024-01-03',
      provider: 'AWS',
      service: 'EC2',
      actualCost: 300,
      expectedCost: 250,
      deviation: '20.00',
      severity: 'Medium',
      message: 'EC2 cost spike: 20% above baseline'
    }
  ],
  summary: { 
    totalAnomalies: 1,
    bySeverity: { Critical: 0, High: 0, Medium: 1, Low: 0 }
  }
};

// Mock AWS cost allocation by tags
const mockAllocations = {
  success: true,
  data: [
    { tagValue: 'Production', totalCost: 850, breakdown: [] },
    { tagValue: 'Development', totalCost: 400, breakdown: [] },
    { tagValue: 'Staging', totalCost: 200, breakdown: [] }
  ],
  summary: { 
    tagKey: 'Environment',
    totalAllocations: 3,
    totalCost: 1450
  }
};

// ============================================================================
// API ROUTES - AWS-Only Endpoints
// ============================================================================

// GET /costs - Fetch AWS cost data
app.get('/costs', (req, res) => res.json(mockCosts));

// GET /optimizations - Get AWS optimization recommendations
app.get('/optimizations', (req, res) => res.json(mockOptimizations));

// GET /anomalies - Get AWS cost anomalies
app.get('/anomalies', (req, res) => res.json(mockAnomalies));

// GET /allocations - Get AWS cost allocation by tags
app.get('/allocations', (req, res) => res.json(mockAllocations));

// POST /estimate - Estimate AWS infrastructure costs
app.post('/estimate', (req, res) => res.json({ 
  success: true,
  data: { 
    provider: 'AWS',
    estimatedMonthlyCost: 30.37,
    instanceType: 't3.medium',
    region: 'us-east-1'
  }
}));

// ============================================================================
// START SERVER
// ============================================================================
const PORT = 3001;
app.listen(PORT, () => console.log(`🚀 AWS Mock API running on http://localhost:${PORT}`));
// Mock Savings Plan analysis
const mockSavingsPlan = {
  success: true,
  data: {
    currentCoverage: { savingsPlans: 45, reservedInstances: 30 },
    recommendation: 'savings-plan',
    potentialMonthlySavings: 320,
    analysis: 'High on-demand usage detected. Savings Plans offer up to 72% savings with flexibility.'
  }
};

// Mock cost forecast
const mockForecast = {
  success: true,
  data: {
    forecast90Days: 4500,
    historicalAverage: 3800,
    trend: '+18.4%',
    confidence: 'high',
    alert: 'Cost increase of 18.4% predicted'
  }
};

// Mock multi-account consolidation
const mockMultiAccount = {
  success: true,
  data: {
    totalAccounts: 5,
    totalCost: 4500,
    accounts: [
      { accountId: '123456789012', accountName: 'Production', cost: 2000, percentage: '44.4' },
      { accountId: '123456789013', accountName: 'Development', cost: 1200, percentage: '26.7' },
      { accountId: '123456789014', accountName: 'Staging', cost: 800, percentage: '17.8' },
      { accountId: '123456789015', accountName: 'Testing', cost: 300, percentage: '6.7' },
      { accountId: '123456789016', accountName: 'Sandbox', cost: 200, percentage: '4.4' }
    ],
    topSpender: { accountId: '123456789012', accountName: 'Production', cost: 2000, percentage: '44.4' }
  }
};

// Mock tagging compliance
const mockTagging = {
  success: true,
  data: {
    complianceRate: '73.5',
    untaggedCount: 12,
    untaggedResources: [
      { type: 'EC2', id: 'i-0123456789abcdef0', missingTags: ['Environment', 'Owner'] },
      { type: 'S3', id: 'my-untagged-bucket', missingTags: ['Project', 'Owner'] },
      { type: 'RDS', id: 'database-prod', missingTags: ['Environment'] },
      { type: 'EC2', id: 'i-0987654321fedcba0', missingTags: ['Project'] }
    ],
    requiredTags: ['Environment', 'Project', 'Owner']
  }
};

// Mock Spot Instance recommendations
const mockSpotAdvisor = {
  success: true,
  data: {
    totalRecommendations: 8,
    estimatedMonthlySavings: 450,
    recommendations: [
      { instanceId: 'i-0123456789abcdef0', instanceType: 't3.medium', currentPrice: '0.042', spotPrice: '0.013', potentialSavings: '69%', interruptionRate: 'low' },
      { instanceId: 'i-0987654321fedcba0', instanceType: 'm5.large', currentPrice: '0.096', spotPrice: '0.029', potentialSavings: '70%', interruptionRate: 'low' },
      { instanceId: 'i-0abcdef123456789', instanceType: 't3.large', currentPrice: '0.083', spotPrice: '0.025', potentialSavings: '70%', interruptionRate: 'medium' }
    ]
  }
};

app.get('/savings-plan', (req, res) => res.json(mockSavingsPlan));
app.get('/forecast', (req, res) => res.json(mockForecast));
app.get('/multi-account', (req, res) => res.json(mockMultiAccount));
app.get('/tagging', (req, res) => res.json(mockTagging));
app.get('/spot-advisor', (req, res) => res.json(mockSpotAdvisor));
