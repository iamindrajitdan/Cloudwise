# Terraform Deployment Guide

## Prerequisites

- Terraform >= 1.6
- AWS CLI configured
- AWS credentials with admin access

## Initial Setup

### 1. Setup Terraform Backend

```bash
cd terraform
bash setup-backend.sh
```

This creates:
- S3 bucket: `cloudwise-terraform-state`
- DynamoDB table: `cloudwise-terraform-locks`

### 2. Initialize Terraform

```bash
terraform init
```

## Deploy to Dev Environment

```bash
# Plan
terraform plan -var-file=environments/dev/terraform.tfvars

# Apply
terraform apply -var-file=environments/dev/terraform.tfvars
```

## Deploy to Prod Environment

```bash
# Plan
terraform plan -var-file=environments/prod/terraform.tfvars

# Apply
terraform apply -var-file=environments/prod/terraform.tfvars
```

## View Outputs

```bash
terraform output
```

## Deploy Frontend

```bash
# Get outputs
API_URL=$(terraform output -raw api_gateway_url)
BUCKET=$(terraform output -raw frontend_bucket_name)
POOL_ID=$(terraform output -raw cognito_user_pool_id)
CLIENT_ID=$(terraform output -raw cognito_client_id)

# Update frontend .env
cd ../frontend
cat > .env << EOF
VITE_API_BASE_URL=$API_URL
VITE_COGNITO_USER_POOL_ID=$POOL_ID
VITE_COGNITO_CLIENT_ID=$CLIENT_ID
VITE_AWS_REGION=us-east-1
EOF

# Build and deploy
npm run build
aws s3 sync build/ s3://$BUCKET --delete

# Invalidate CloudFront
DIST_ID=$(terraform output -raw cloudfront_distribution_id)
aws cloudfront create-invalidation --distribution-id $DIST_ID --paths "/*"
```

## Destroy Infrastructure

```bash
terraform destroy -var-file=environments/dev/terraform.tfvars
```

## Module Structure

```
terraform/
├── main.tf              # Root module
├── variables.tf         # Root variables
├── outputs.tf           # Root outputs
├── providers.tf         # Provider config
├── modules/
│   ├── dynamodb/        # DynamoDB tables
│   ├── cognito/         # User pool
│   ├── lambda/          # Lambda functions
│   ├── api_gateway/     # API Gateway
│   └── s3_cloudfront/   # Frontend hosting
└── environments/
    ├── dev/             # Dev variables
    └── prod/            # Prod variables
```

## State Management

- State stored in S3: `s3://cloudwise-terraform-state/cloudwise/terraform.tfstate`
- State locking via DynamoDB: `cloudwise-terraform-locks`
- Encryption enabled

## CI/CD

GitHub Actions automatically:
1. Runs `terraform plan` on PR
2. Runs `terraform apply` on merge to main
3. Deploys frontend to S3
4. Invalidates CloudFront cache

## Troubleshooting

### Backend not initialized
```bash
terraform init -reconfigure
```

### State locked
```bash
# Check DynamoDB for lock
aws dynamodb scan --table-name cloudwise-terraform-locks

# Force unlock (use with caution)
terraform force-unlock LOCK_ID
```

### Lambda deployment fails
```bash
# Ensure backend code is zipped
cd ../backend
npm install
cd ../terraform
terraform apply -replace=module.lambda.aws_lambda_function.get_costs
```
