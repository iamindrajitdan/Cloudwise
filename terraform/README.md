# CloudWise Terraform Infrastructure

## Overview

Complete Terraform configuration for CloudWise multi-cloud cost analyzer.

## Structure

```
terraform/
├── main.tf                    # Root module
├── variables.tf               # Root variables
├── outputs.tf                 # Root outputs
├── providers.tf               # AWS provider + S3 backend
├── modules/
│   ├── dynamodb/             # 4 DynamoDB tables
│   ├── cognito/              # User pool + client
│   ├── lambda/               # 5 Lambda functions + IAM
│   ├── api_gateway/          # API Gateway + authorizer
│   └── s3_cloudfront/        # Frontend hosting + CDN
├── environments/
│   ├── dev/                  # Dev environment vars
│   └── prod/                 # Prod environment vars
├── setup-backend.sh          # Setup S3 + DynamoDB backend
├── deploy.sh                 # Quick deploy script
└── TERRAFORM_GUIDE.md        # Detailed guide
```

## Quick Start

### 1. Setup Backend (One-time)

```bash
bash setup-backend.sh
```

### 2. Initialize

```bash
terraform init
```

### 3. Deploy Dev

```bash
terraform apply -var-file=environments/dev/terraform.tfvars
```

### 4. View Outputs

```bash
terraform output
```

## Modules

### DynamoDB Module
- Creates 4 tables: costs, users, alerts, recommendations
- Pay-per-request billing
- Point-in-time recovery enabled

### Cognito Module
- User pool with email authentication
- Password policy enforcement
- App client for frontend

### Lambda Module
- 5 functions: get-costs, get-optimizations, detect-anomalies, cost-estimate, get-allocations
- IAM role with DynamoDB + Cost Explorer permissions
- CloudWatch logs (7-day retention)
- X-Ray tracing enabled
- CloudWatch alarms for errors

### API Gateway Module
- REST API with 5 endpoints
- Cognito authorizer
- CORS enabled
- CloudWatch logging
- X-Ray tracing

### S3 CloudFront Module
- S3 bucket for frontend hosting
- CloudFront distribution with HTTPS
- Custom error pages for SPA routing

## Environment Management

### Dev Environment
```bash
terraform apply -var-file=environments/dev/terraform.tfvars
```

### Prod Environment
```bash
terraform apply -var-file=environments/prod/terraform.tfvars
```

## State Management

- **Backend**: S3 bucket `cloudwise-terraform-state`
- **Locking**: DynamoDB table `cloudwise-terraform-locks`
- **Encryption**: Enabled
- **Versioning**: Enabled

## Outputs

After deployment, get outputs:

```bash
terraform output api_gateway_url          # API endpoint
terraform output cognito_user_pool_id     # User pool ID
terraform output cognito_client_id        # App client ID
terraform output frontend_bucket_name     # S3 bucket
terraform output cloudfront_url           # CDN URL
terraform output cloudfront_distribution_id  # Distribution ID
```

## Deploy Frontend

```bash
# Get outputs
API_URL=$(terraform output -raw api_gateway_url)
BUCKET=$(terraform output -raw frontend_bucket_name)
POOL_ID=$(terraform output -raw cognito_user_pool_id)
CLIENT_ID=$(terraform output -raw cognito_client_id)
DIST_ID=$(terraform output -raw cloudfront_distribution_id)

# Build frontend
cd ../frontend
cat > .env << EOF
VITE_API_BASE_URL=$API_URL
VITE_COGNITO_USER_POOL_ID=$POOL_ID
VITE_COGNITO_CLIENT_ID=$CLIENT_ID
VITE_AWS_REGION=us-east-1
EOF

npm run build

# Deploy to S3
aws s3 sync build/ s3://$BUCKET --delete

# Invalidate cache
aws cloudfront create-invalidation --distribution-id $DIST_ID --paths "/*"
```

## CI/CD

GitHub Actions workflow (`.github/workflows/terraform-deploy.yml`):

1. **On PR**: Run `terraform plan`
2. **On merge to main**: Run `terraform apply`
3. Build and deploy frontend
4. Invalidate CloudFront cache

## Commands

```bash
# Format code
terraform fmt -recursive

# Validate
terraform validate

# Plan
terraform plan -var-file=environments/dev/terraform.tfvars

# Apply
terraform apply -var-file=environments/dev/terraform.tfvars

# Destroy
terraform destroy -var-file=environments/dev/terraform.tfvars

# Show state
terraform show

# List resources
terraform state list

# Output specific value
terraform output -raw api_gateway_url
```

## Troubleshooting

### State locked
```bash
terraform force-unlock LOCK_ID
```

### Re-initialize
```bash
terraform init -reconfigure
```

### Replace resource
```bash
terraform apply -replace=module.lambda.aws_lambda_function.get_costs
```

### Import existing resource
```bash
terraform import module.dynamodb.aws_dynamodb_table.costs cloudwise-dev-costs
```

## Cost Estimate

Monthly AWS costs: **$15-30**

- Lambda: $5-10
- API Gateway: $3-5
- DynamoDB: $2-5
- S3 + CloudFront: $2-5
- CloudWatch: $2-5

## Resources Created

- 4 DynamoDB tables
- 5 Lambda functions
- 1 API Gateway
- 1 Cognito User Pool
- 1 S3 bucket
- 1 CloudFront distribution
- 1 IAM role
- 5 CloudWatch log groups
- 1 CloudWatch alarm

**Total: 20 AWS resources**

## Documentation

- [TERRAFORM_GUIDE.md](TERRAFORM_GUIDE.md) - Detailed guide

- [README.md](../README.md) - Project overview
