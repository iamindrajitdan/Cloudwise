# CloudWise - Code Documentation Guide

## 📚 Overview

This guide explains the codebase structure and key concepts for anyone new to the project.

## 🏗️ Project Structure

```
Cloudwise/
├── backend/              # Node.js Lambda functions
│   ├── src/
│   │   ├── functions/   # 5 Lambda handlers (API endpoints)
│   │   ├── utils/       # Shared utilities and helpers
│   │   └── server.js    # Local development mock API
│   └── tests/           # Unit tests
│
├── frontend/            # React application
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── pages/       # Page components (routes)
│   │   ├── services/    # API client and auth
│   │   └── App.jsx      # Main application component
│   └── public/          # Static assets
│
└── terraform/           # Infrastructure as Code
    ├── modules/         # Reusable Terraform modules
    │   ├── dynamodb/    # Database tables
    │   ├── cognito/     # Authentication
    │   ├── lambda/      # Serverless functions
    │   ├── api_gateway/ # REST API
    │   └── s3_cloudfront/ # Frontend hosting
    └── environments/    # Environment-specific configs
        ├── dev/         # Development environment
        └── prod/        # Production environment
```

## 🔑 Key Concepts

### 1. Infrastructure (Terraform)

**What it does:** Defines all AWS resources as code

**Main files:**
- `main.tf` - Orchestrates all modules
- `providers.tf` - AWS provider configuration
- `variables.tf` - Input variables
- `outputs.tf` - Output values (API URLs, etc.)

**Modules:**
- **DynamoDB** - 4 tables for data storage
- **Cognito** - User authentication
- **Lambda** - 5 serverless functions
- **API Gateway** - REST API endpoints
- **S3/CloudFront** - Frontend hosting + CDN

### 2. Backend (Node.js)

**What it does:** Serverless API functions that run on AWS Lambda

**5 Lambda Functions:**

1. **get-costs.js**
   - Fetches cost data from AWS/Azure/GCP
   - Aggregates and normalizes data
   - Stores in DynamoDB

2. **get-optimizations.js**
   - Analyzes resource utilization
   - Generates cost-saving recommendations
   - Identifies idle resources

3. **detect-anomalies.js**
   - Detects cost spikes (>20% deviation)
   - Sends alerts via Slack/Email
   - Stores anomalies in DynamoDB

4. **cost-estimate.js**
   - Estimates infrastructure costs
   - Compares pricing across providers
   - Used by DevOps for planning

5. **get-allocations.js**
   - Groups costs by tags (Project, Team, etc.)
   - Enables showback/chargeback
   - Exports cost allocation reports

**Utilities:**
- `dynamodb.js` - Database operations
- `anomaly-detector.js` - Statistical analysis
- `cost-estimator.js` - Pricing calculations
- `notifier.js` - Slack/Email alerts
- `providers/` - Cloud provider adapters

### 3. Frontend (React)

**What it does:** User interface for viewing costs and insights

**Pages:**

1. **Dashboard** (`pages/Dashboard.jsx`)
   - Overview of total costs
   - Cost trends chart (Chart.js)
   - Provider breakdown (pie chart)

2. **Optimizations** (`pages/Optimizations.jsx`)
   - List of cost-saving recommendations
   - Potential savings calculation
   - Priority-based sorting

3. **Anomalies** (`pages/Anomalies.jsx`)
   - Cost spike alerts
   - Severity classification
   - Alert history

4. **Allocations** (`pages/Allocations.jsx`)
   - Cost breakdown by tags
   - Bar chart visualization
   - Export to CSV

5. **Login** (`pages/Login.jsx`)
   - User authentication
   - Cognito integration

**Components:**
- `Layout.jsx` - Navigation and header
- `Card.jsx` - Reusable card container

**Services:**
- `api.js` - HTTP client for backend API
- `auth.js` - Cognito authentication (production)
- `auth-mock.js` - Mock auth (local development)

## 🔄 Data Flow

### Example: Viewing Cost Dashboard

```
1. User opens Dashboard page
   ↓
2. Dashboard.jsx calls api.getCosts()
   ↓
3. API client sends GET /costs to API Gateway
   ↓
4. API Gateway validates JWT token (Cognito)
   ↓
5. API Gateway invokes get-costs Lambda
   ↓
6. Lambda fetches data from:
   - AWS Cost Explorer API
   - Azure Consumption API
   - GCP Billing API
   ↓
7. Lambda normalizes and aggregates data
   ↓
8. Lambda stores in DynamoDB (cache)
   ↓
9. Lambda returns JSON response
   ↓
10. Dashboard displays charts with Chart.js
```

## 🎨 Styling

**TailwindCSS** - Utility-first CSS framework

**Dark Mode:**
- Toggle in navigation bar
- Uses `dark:` prefix for dark mode styles
- Persists via `document.documentElement.classList`

**Example:**
```jsx
<div className="bg-white dark:bg-gray-800">
  <h1 className="text-gray-900 dark:text-white">Title</h1>
</div>
```

## 🔐 Authentication

**Cognito User Pool:**
- Email + password authentication
- JWT tokens (1 hour expiry)
- Password policy enforcement

**Flow:**
1. User enters credentials
2. Cognito validates and returns JWT
3. Frontend stores token in localStorage
4. All API requests include token in Authorization header
5. API Gateway validates token before invoking Lambda

## 💾 Database (DynamoDB)

**4 Tables:**

1. **costs** - Multi-cloud cost data
   - Key: `id` (string)
   - Attributes: date, provider, costs[], totalCost

2. **users** - User profiles
   - Key: `userId` (string)
   - Attributes: email, role, preferences

3. **alerts** - Anomaly alerts
   - Key: `id` (string)
   - Attributes: date, provider, severity, message

4. **recommendations** - Optimization suggestions
   - Key: `id` (string)
   - Attributes: type, resourceId, potentialSavings

## 🚀 Deployment

### Local Development

```bash
# Backend (mock API)
cd backend
npm install
npm run dev  # Runs on http://localhost:3001

# Frontend
cd frontend
npm install
npm run dev  # Runs on http://localhost:3000
```

### AWS Deployment

```bash
# Deploy infrastructure
cd terraform
terraform init
terraform apply -var-file=environments/dev/terraform.tfvars

# Deploy frontend
cd ../frontend
npm run build
aws s3 sync build/ s3://BUCKET_NAME --delete
```

## 🧪 Testing

```bash
# Backend tests
cd backend
npm test

# Run specific test
npm test anomaly-detector.test.js
```

## 📝 Adding New Features

### Add New API Endpoint

1. **Create Lambda function** (`backend/src/functions/new-function.js`)
2. **Add to Lambda module** (`terraform/modules/lambda/main.tf`)
3. **Add API Gateway route** (`terraform/modules/api_gateway/main.tf`)
4. **Add frontend API call** (`frontend/src/services/api.js`)
5. **Create UI page** (`frontend/src/pages/NewPage.jsx`)
6. **Add route** (`frontend/src/App.jsx`)

### Add New Cloud Provider

1. **Create provider adapter** (`backend/src/utils/providers/new-provider.js`)
2. **Implement interface:**
   - `fetchCosts(startDate, endDate)`
   - `getIdleResources()`
   - `normalizeCostData(rawData)`
3. **Add to Lambda functions** (import and use adapter)
4. **Update frontend** (add provider to filters)

## 🐛 Debugging

### Backend Issues
- Check CloudWatch Logs: `/aws/lambda/FUNCTION_NAME`
- Enable X-Ray tracing for request flow
- Test Lambda locally with mock events

### Frontend Issues
- Check browser console for errors
- Verify API URL in `.env`
- Check network tab for API responses
- Ensure Cognito tokens are valid

### Terraform Issues
- Run `terraform validate`
- Check `terraform plan` output
- Review CloudWatch logs for Lambda errors
- Verify IAM permissions

## 📚 Resources

- **AWS Lambda Docs:** https://docs.aws.amazon.com/lambda/
- **Terraform AWS Provider:** https://registry.terraform.io/providers/hashicorp/aws/
- **React Docs:** https://react.dev/
- **TailwindCSS:** https://tailwindcss.com/docs
- **Chart.js:** https://www.chartjs.org/docs/

## 💡 Best Practices

1. **Always comment complex logic**
2. **Use descriptive variable names**
3. **Keep functions small and focused**
4. **Write tests for critical logic**
5. **Follow DRY principle (Don't Repeat Yourself)**
6. **Use environment variables for config**
7. **Never commit secrets or credentials**
8. **Tag all AWS resources properly**
9. **Enable encryption everywhere**
10. **Monitor costs and set budgets**

## 🤝 Contributing

1. Create feature branch
2. Make changes with clear comments
3. Test locally
4. Run `terraform plan` to verify
5. Submit pull request
6. CI/CD will test and deploy

---

**Questions?** Check the documentation files or open an issue!
