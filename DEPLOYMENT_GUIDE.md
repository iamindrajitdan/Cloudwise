# CloudWise Deployment Guide

Complete step-by-step guide to deploy CloudWise to AWS.

## Prerequisites Checklist

- [ ] AWS Account with administrator access
- [ ] AWS CLI installed and configured
- [ ] Node.js 18+ installed
- [ ] Python 3.9+ installed
- [ ] Git installed
- [ ] AWS CDK CLI installed: `npm install -g aws-cdk`

## Cloud Provider Setup

### AWS Setup

1. **Enable Cost Explorer API**
   ```bash
   # Log in to AWS Console
   # Navigate to: Billing > Cost Explorer
   # Click "Enable Cost Explorer"
   # Wait 24 hours for data to populate
   ```

2. **Create IAM User for Cost Explorer**
   ```bash
   aws iam create-user --user-name cloudwise-cost-reader
   
   aws iam attach-user-policy \
     --user-name cloudwise-cost-reader \
     --policy-arn arn:aws:iam::aws:policy/AWSBillingReadOnlyAccess
   
   aws iam create-access-key --user-name cloudwise-cost-reader
   # Save the access key and secret
   ```

### Azure Setup (Optional)

1. **Create Service Principal**
   ```bash
   az ad sp create-for-rbac --name cloudwise-reader \
     --role "Billing Reader" \
     --scopes /subscriptions/{subscription-id}
   ```

2. **Save Credentials**
   - Tenant ID
   - Client ID
   - Client Secret
   - Subscription ID

### GCP Setup (Optional)

1. **Enable Cloud Billing API**
   ```bash
   gcloud services enable cloudbilling.googleapis.com
   ```

2. **Create Service Account**
   ```bash
   gcloud iam service-accounts create cloudwise-reader \
     --display-name="CloudWise Cost Reader"
   
   gcloud projects add-iam-policy-binding PROJECT_ID \
     --member="serviceAccount:cloudwise-reader@PROJECT_ID.iam.gserviceaccount.com" \
     --role="roles/billing.viewer"
   
   gcloud iam service-accounts keys create key.json \
     --iam-account=cloudwise-reader@PROJECT_ID.iam.gserviceaccount.com
   ```

---

## Local Development Setup

### 1. Clone Repository
```bash
git clone https://github.com/your-org/cloudwise.git
cd cloudwise
```

### 2. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your credentials
npm test  # Verify tests pass
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
cp .env.example .env
# Will update after CDK deployment
npm run dev  # Test local development
```

### 4. Infrastructure Setup
```bash
cd ../infra
pip install -r requirements.txt
```

---

## AWS Deployment

### Step 1: Configure AWS Credentials

```bash
aws configure
# Enter your AWS Access Key ID
# Enter your AWS Secret Access Key
# Default region: us-east-1
# Default output format: json
```

### Step 2: Bootstrap CDK (First Time Only)

```bash
cd infra
cdk bootstrap aws://ACCOUNT-ID/us-east-1
```

### Step 3: Review Infrastructure

```bash
# See what will be created
cdk synth

# Review the CloudFormation template
cdk diff
```

### Step 4: Deploy Infrastructure

```bash
# Deploy all stacks
cdk deploy --all --require-approval never

# Or deploy with confirmation
cdk deploy --all
```

**Expected Output:**
```
✅  CloudWiseStack

Outputs:
CloudWiseStack.APIEndpoint = https://abc123.execute-api.us-east-1.amazonaws.com/prod/
CloudWiseStack.UserPoolId = us-east-1_ABC123XYZ
CloudWiseStack.UserPoolClientId = 1a2b3c4d5e6f7g8h9i0j
CloudWiseStack.FrontendBucket = cloudwisestack-frontendbucket-abc123
CloudWiseStack.CloudFrontURL = https://d1234567890abc.cloudfront.net
CloudWiseStack.Region = us-east-1
```

**Save these outputs!** You'll need them for frontend configuration.

### Step 5: Configure Frontend

```bash
cd ../frontend

# Update .env with CDK outputs
cat > .env << EOF
VITE_API_BASE_URL=https://abc123.execute-api.us-east-1.amazonaws.com/prod
VITE_COGNITO_USER_POOL_ID=us-east-1_ABC123XYZ
VITE_COGNITO_CLIENT_ID=1a2b3c4d5e6f7g8h9i0j
VITE_AWS_REGION=us-east-1
EOF
```

### Step 6: Build and Deploy Frontend

```bash
# Build production bundle
npm run build

# Deploy to S3
aws s3 sync build/ s3://cloudwisestack-frontendbucket-abc123 --delete

# Invalidate CloudFront cache
DISTRIBUTION_ID=$(aws cloudfront list-distributions \
  --query "DistributionList.Items[?Origins.Items[?DomainName.contains(@, 'cloudwise')]].Id | [0]" \
  --output text)

aws cloudfront create-invalidation \
  --distribution-id $DISTRIBUTION_ID \
  --paths "/*"
```

### Step 7: Create Initial User

```bash
# Create admin user in Cognito
aws cognito-idp admin-create-user \
  --user-pool-id us-east-1_ABC123XYZ \
  --username admin@yourcompany.com \
  --user-attributes Name=email,Value=admin@yourcompany.com \
  --temporary-password TempPass123! \
  --message-action SUPPRESS

# Set permanent password
aws cognito-idp admin-set-user-password \
  --user-pool-id us-east-1_ABC123XYZ \
  --username admin@yourcompany.com \
  --password YourSecurePassword123! \
  --permanent
```

---

## Verification

### 1. Test API Endpoints

```bash
# Get Cognito token (use Postman or curl)
# Then test endpoints

curl -X GET "https://abc123.execute-api.us-east-1.amazonaws.com/prod/costs" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### 2. Access Frontend

```bash
# Open CloudFront URL in browser
open https://d1234567890abc.cloudfront.net

# Or use custom domain if configured
```

### 3. Verify Lambda Functions

```bash
# Check Lambda logs
aws logs tail /aws/lambda/CloudWiseStack-GetCostsFunction --follow

# Test Lambda directly
aws lambda invoke \
  --function-name CloudWiseStack-GetCostsFunction \
  --payload '{"queryStringParameters":{}}' \
  response.json

cat response.json
```

### 4. Check DynamoDB Tables

```bash
# List tables
aws dynamodb list-tables

# Scan costs table
aws dynamodb scan --table-name CloudWiseStack-CostsTable --max-items 5
```

---

## CI/CD Setup (GitHub Actions)

### 1. Configure GitHub Secrets

Go to: Repository Settings > Secrets and Variables > Actions

Add secrets:
- `AWS_ACCESS_KEY_ID`
- `AWS_SECRET_ACCESS_KEY`
- `AWS_REGION` (us-east-1)

### 2. Push to GitHub

```bash
git add .
git commit -m "Initial CloudWise deployment"
git push origin main
```

### 3. Monitor Deployment

- Go to GitHub Actions tab
- Watch the deployment pipeline
- Verify all steps complete successfully

---

## Post-Deployment Configuration

### 1. Configure Slack Notifications (Optional)

```bash
# Create Slack webhook
# Add to Lambda environment variables

aws lambda update-function-configuration \
  --function-name CloudWiseStack-DetectAnomaliesFunction \
  --environment "Variables={SLACK_WEBHOOK_URL=https://hooks.slack.com/services/YOUR/WEBHOOK/URL}"
```

### 2. Set Up CloudWatch Alarms

```bash
# Create alarm for Lambda errors
aws cloudwatch put-metric-alarm \
  --alarm-name cloudwise-lambda-errors \
  --alarm-description "Alert on Lambda errors" \
  --metric-name Errors \
  --namespace AWS/Lambda \
  --statistic Sum \
  --period 300 \
  --threshold 5 \
  --comparison-operator GreaterThanThreshold \
  --evaluation-periods 1
```

### 3. Configure Custom Domain (Optional)

```bash
# Request ACM certificate
aws acm request-certificate \
  --domain-name cloudwise.yourcompany.com \
  --validation-method DNS

# Update CloudFront distribution with custom domain
# Update Route53 with CNAME record
```

---

## Troubleshooting

### Issue: CDK Deploy Fails

**Solution:**
```bash
# Check AWS credentials
aws sts get-caller-identity

# Verify CDK bootstrap
cdk bootstrap --show-template

# Check for existing resources
aws cloudformation list-stacks
```

### Issue: Lambda Function Errors

**Solution:**
```bash
# Check CloudWatch logs
aws logs tail /aws/lambda/FUNCTION_NAME --follow

# Test locally
cd backend
node -e "require('./src/functions/get-costs').handler({queryStringParameters:{}}, {})"
```

### Issue: Frontend Not Loading

**Solution:**
```bash
# Check S3 bucket policy
aws s3api get-bucket-policy --bucket BUCKET_NAME

# Verify CloudFront distribution
aws cloudfront get-distribution --id DISTRIBUTION_ID

# Check browser console for errors
```

### Issue: Cognito Authentication Fails

**Solution:**
```bash
# Verify user pool configuration
aws cognito-idp describe-user-pool --user-pool-id USER_POOL_ID

# Check user status
aws cognito-idp admin-get-user \
  --user-pool-id USER_POOL_ID \
  --username USERNAME
```

---

## Cleanup / Teardown

To remove all resources:

```bash
cd infra

# Destroy all stacks
cdk destroy --all

# Manually delete S3 buckets if needed
aws s3 rb s3://BUCKET_NAME --force

# Delete CloudWatch log groups
aws logs delete-log-group --log-group-name /aws/lambda/FUNCTION_NAME
```

---

## Cost Estimation

Expected monthly AWS costs for CloudWise:

- **Lambda**: ~$5-10 (based on usage)
- **API Gateway**: ~$3-5 (1M requests)
- **DynamoDB**: ~$2-5 (on-demand pricing)
- **S3**: ~$1-2 (frontend hosting)
- **CloudFront**: ~$1-3 (data transfer)
- **Cognito**: Free tier (up to 50,000 MAUs)
- **CloudWatch**: ~$2-5 (logs and metrics)

**Total: ~$15-30/month** (varies with usage)

---

## Support

For issues:
1. Check CloudWatch logs
2. Review API Gateway execution logs
3. Test Lambda functions individually
4. Verify IAM permissions
5. Open GitHub issue with details
