# CloudWise - AWS Cost Analyzer & Optimizer

**AWS-only** FinOps SaaS platform for cost visibility, optimization insights, and anomaly detection.

## 🏗️ Architecture

- **Frontend**: React 18 + TailwindCSS + Chart.js
- **Backend**: AWS Lambda (Node.js 20) + API Gateway
- **Database**: Amazon DynamoDB
- **Auth**: Amazon Cognito
- **IaC**: Terraform
- **CI/CD**: GitHub Actions

## 📁 Project Structure

```
cloudwise/
├── frontend/           # React application
├── backend/            # Lambda functions (AWS-only)
└── terraform/          # Infrastructure as Code
    └── modules/        # Reusable Terraform modules
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Terraform >= 1.10
- AWS CLI configured
- AWS Cost Explorer API enabled

### 1. Deploy Infrastructure
```bash
cd terraform
bash setup-backend.sh  # First time only
terraform init
terraform apply -var-file=environments/dev/terraform.tfvars
```

### 2. Deploy Frontend
```bash
cd frontend
npm install
npm run build
aws s3 sync build/ s3://BUCKET_NAME --delete
```

### 3. Local Development
```bash
# Backend (AWS mock API)
cd backend && npm install && npm run dev

# Frontend
cd frontend && npm install && npm run dev
```

## 🎯 Key Features

### Core Features
- **AWS Cost Dashboard** - EC2, S3, RDS, Lambda costs
- **Optimization Recommendations** - Idle resources, right-sizing
- **Anomaly Detection** - Cost spike alerts
- **Tag-Based Allocation** - Cost by Environment/Project
- **Cost Estimation API** - DevOps integration

### Unique Features 🌟
- **Savings Plan Analyzer** - AI-powered recommendations for Savings Plans vs Reserved Instances with ROI analysis
- **ML Cost Forecasting** - Predict 90-day costs using historical patterns with confidence intervals
- **Multi-Account Consolidation** - Aggregate costs across AWS Organizations with account-level breakdown
- **Tagging Compliance Scanner** - Identify untagged resources costing money across EC2, S3, RDS
- **Spot Instance Advisor** - Real-time recommendations for EC2 Spot usage with interruption risk analysis

## 📊 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /costs | Get AWS costs from Cost Explorer |
| GET | /optimizations | Get AWS optimization recommendations |
| GET | /anomalies | Get AWS cost anomalies |
| POST | /estimate | Estimate AWS infrastructure cost |
| GET | /allocations | Get AWS cost by tags |
| GET | /savings-plan | Analyze Savings Plans vs Reserved Instances |
| GET | /forecast | Get 90-day ML cost forecast |
| GET | /multi-account | Consolidate costs across AWS accounts |
| GET | /tagging | Check resource tagging compliance |
| GET | /spot-advisor | Get Spot Instance recommendations |

## 🔐 Security

- Encryption at rest (DynamoDB, S3)
- Encryption in transit (HTTPS, TLS 1.2+)
- Cognito JWT authentication
- IAM least privilege
- CloudWatch logging

## 💰 Monthly Cost

**AWS:** $15-30
- Lambda: $5-10
- API Gateway: $3-5
- DynamoDB: $2-5
- S3 + CloudFront: $2-5
- CloudWatch: $2-5
- Cognito: Free tier

## 📝 License

MIT
