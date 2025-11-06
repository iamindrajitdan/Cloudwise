# Demo Data & User Flows

## Demo Seed Data

### Sample Cost Data (AWS)
```json
{
  "date": "2024-01-15",
  "provider": "AWS",
  "costs": [
    { "service": "EC2", "amount": 450.00, "currency": "USD", "usage": 730 },
    { "service": "RDS", "amount": 125.00, "currency": "USD", "usage": 730 },
    { "service": "S3", "amount": 45.00, "currency": "USD", "usage": 2000 },
    { "service": "Lambda", "amount": 12.50, "currency": "USD", "usage": 1000000 }
  ],
  "totalCost": 632.50
}
```

### Sample Optimization Recommendations
```json
[
  {
    "type": "idle_resource",
    "provider": "aws",
    "resourceId": "i-0a1b2c3d4e5f6g7h8",
    "resourceType": "EC2",
    "region": "us-east-1",
    "monthlyCost": 73.00,
    "utilizationPercent": 3,
    "recommendation": "Instance idle for 28 days. Consider stopping or terminating.",
    "potentialSavings": 73.00,
    "priority": "High"
  },
  {
    "type": "right_sizing",
    "provider": "aws",
    "resourceId": "i-9h8g7f6e5d4c3b2a1",
    "currentType": "t3.large",
    "recommendedType": "t3.medium",
    "estimatedMonthlySavings": 30.37,
    "reason": "Average CPU: 25%, Memory: 40%",
    "potentialSavings": 30.37,
    "priority": "Medium"
  }
]
```

### Sample Anomalies
```json
[
  {
    "date": "2024-01-20",
    "provider": "AWS",
    "actualCost": 950.00,
    "expectedCost": 650.00,
    "deviation": "46.15",
    "severity": "High",
    "message": "Cost spike detected: 46.2% deviation from baseline"
  }
]
```

---

## User Flows

### Flow 1: Admin User - Complete Setup

**Persona:** Sarah, Cloud Operations Manager

**Goal:** Set up CloudWise and configure monitoring for all cloud accounts

**Steps:**

1. **Sign Up**
   - Navigate to CloudWise login page
   - Click "Sign Up"
   - Enter email: sarah@company.com
   - Create password (meets requirements)
   - Verify email via Cognito

2. **Configure Cloud Providers**
   - Log in to CloudWise
   - Navigate to Settings (future feature)
   - Add AWS credentials (Cost Explorer API access)
   - Add Azure subscription details
   - Add GCP billing account
   - Test connections

3. **View Dashboard**
   - See total spend across all providers: $3,750/month
   - View cost trend chart showing 30-day history
   - See provider breakdown: AWS 60%, Azure 25%, GCP 15%

4. **Review Optimizations**
   - Navigate to Optimizations page
   - See 15 recommendations with $450/month potential savings
   - Filter by priority: High
   - Review idle EC2 instance recommendation
   - Export recommendations to CSV

5. **Configure Alerts**
   - Set anomaly threshold to 25%
   - Add Slack webhook URL
   - Add email recipients
   - Test alert notification

6. **Set Up Cost Allocation**
   - Navigate to Allocations page
   - Select tag: "Project"
   - View cost breakdown by project
   - Export report to PDF

---

### Flow 2: Engineer User - Check Project Costs

**Persona:** Mike, Software Engineer

**Goal:** Check costs for his project and identify optimization opportunities

**Steps:**

1. **Log In**
   - Navigate to CloudWise
   - Enter credentials
   - Authenticate via Cognito

2. **View Dashboard**
   - See overview of total costs
   - Notice cost spike in recent days
   - Click on anomaly notification

3. **Investigate Anomaly**
   - Navigate to Anomalies page
   - See alert: "Cost spike detected: 46.2% deviation"
   - Date: January 20, 2024
   - Expected: $650, Actual: $950
   - Identify cause: New EC2 instances launched

4. **Check Project Allocation**
   - Navigate to Allocations page
   - Filter by tag: "Project"
   - Find his project: "ProjectAlpha"
   - See cost: $1,250/month
   - Compare with budget: $1,000/month (over budget)

5. **Review Optimizations**
   - Navigate to Optimizations page
   - Filter by project tag
   - Find 3 recommendations for ProjectAlpha
   - Idle instance: $73/month savings
   - Right-sizing opportunity: $30/month savings
   - Create Jira ticket to implement changes

6. **Estimate New Infrastructure**
   - Use cost estimation tool
   - Input: t3.medium, us-east-1, 730 hours
   - See estimate: $30.37/month
   - Compare providers: GCP cheaper by $11
   - Share estimate with team

---

### Flow 3: Manager User - Monthly Cost Review

**Persona:** Jennifer, Engineering Manager

**Goal:** Review monthly costs and prepare report for leadership

**Steps:**

1. **Log In**
   - Access CloudWise dashboard

2. **Generate Monthly Report**
   - Select date range: Last 30 days
   - View total spend: $3,750
   - Compare to previous month: +12% increase

3. **Analyze Cost Trends**
   - View cost trend chart
   - Identify spike on Jan 20
   - Review anomaly details
   - Document cause: Load testing environment

4. **Review Team Allocations**
   - Navigate to Allocations page
   - Group by: "Team"
   - See breakdown:
     - Team A: $1,500 (40%)
     - Team B: $1,200 (32%)
     - Team C: $1,050 (28%)

5. **Identify Savings Opportunities**
   - Navigate to Optimizations
   - Total potential savings: $450/month
   - Prioritize high-impact items
   - Assign recommendations to team leads

6. **Export Reports**
   - Export cost allocation CSV
   - Export optimization recommendations
   - Create presentation for leadership
   - Set action items for next sprint

7. **Configure Budget Alerts**
   - Set monthly budget: $4,000
   - Configure alert at 80% threshold
   - Add stakeholders to notification list

---

## Testing Scenarios

### Scenario 1: Cost Spike Detection
1. Simulate cost spike by modifying mock data
2. Run anomaly detection Lambda
3. Verify Slack notification sent
4. Check alert appears in UI
5. Verify severity level is correct

### Scenario 2: Optimization Recommendations
1. Create idle EC2 instance (mock)
2. Run optimization Lambda
3. Verify recommendation appears
4. Check potential savings calculation
5. Verify priority assignment

### Scenario 3: Multi-Cloud Cost Aggregation
1. Add costs from AWS, Azure, GCP
2. Verify currency normalization
3. Check provider breakdown chart
4. Verify total cost calculation
5. Test date range filtering

### Scenario 4: Cost Estimation
1. Submit estimation request via API
2. Verify pricing lookup
3. Check calculation accuracy
4. Test provider comparison
5. Verify response format

---

## Sample API Calls for Testing

### Get Costs
```bash
curl -X GET "https://api-url/prod/costs?startDate=2024-01-01&endDate=2024-01-31" \
  -H "Authorization: Bearer TOKEN"
```

### Get Optimizations
```bash
curl -X GET "https://api-url/prod/optimizations" \
  -H "Authorization: Bearer TOKEN"
```

### Estimate Cost
```bash
curl -X POST "https://api-url/prod/estimate" \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "provider": "aws",
    "resourceType": "ec2",
    "instanceType": "t3.medium",
    "region": "us-east-1",
    "hoursPerMonth": 730,
    "compare": true
  }'
```

---

## Demo User Accounts

After deployment, create these test users in Cognito:

1. **Admin User**
   - Username: admin@cloudwise.demo
   - Role: Admin
   - Access: Full

2. **Manager User**
   - Username: manager@cloudwise.demo
   - Role: Manager
   - Access: View all, no user management

3. **Engineer User**
   - Username: engineer@cloudwise.demo
   - Role: Engineer
   - Access: View assigned projects only
