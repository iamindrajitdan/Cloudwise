# CloudWise - Quick Start Guide

Get CloudWise running in 15 minutes!

## Prerequisites

```bash
# Check versions
node --version  # Should be 18+
python --version  # Should be 3.9+
aws --version  # AWS CLI installed
```

## 5-Step Deployment

### Step 1: Install Dependencies (3 min)

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install

# Infrastructure
cd ../infra
pip install -r requirements.txt
```

### Step 2: Configure AWS (2 min)

```bash
# Set AWS credentials
aws configure
# Enter: Access Key, Secret Key, Region (us-east-1), Format (json)

# Bootstrap CDK (first time only)
cd infra
cdk bootstrap
```

### Step 3: Deploy Infrastructure (5 min)

```bash
# Deploy all AWS resources
cdk deploy --all --require-approval never

# Save the outputs shown - you'll need them!
```

### Step 4: Configure Frontend (2 min)

```bash
cd ../frontend

# Create .env file with CDK outputs
cat > .env << 'EOF'
VITE_API_BASE_URL=<YOUR_API_ENDPOINT_FROM_CDK_OUTPUT>
VITE_COGNITO_USER_POOL_ID=<YOUR_USER_POOL_ID>
VITE_COGNITO_CLIENT_ID=<YOUR_CLIENT_ID>
VITE_AWS_REGION=us-east-1
EOF
```

### Step 5: Deploy Frontend (3 min)

```bash
# Build
npm run build

# Deploy to S3 (use bucket name from CDK output)
aws s3 sync build/ s3://<YOUR_BUCKET_NAME> --delete

# Get CloudFront URL from CDK output and open in browser
```

## Create First User

```bash
# Replace with your values
aws cognito-idp admin-create-user \
  --user-pool-id <YOUR_USER_POOL_ID> \
  --username admin@example.com \
  --user-attributes Name=email,Value=admin@example.com \
  --temporary-password TempPass123!

# Set permanent password
aws cognito-idp admin-set-user-password \
  --user-pool-id <YOUR_USER_POOL_ID> \
  --username admin@example.com \
  --password YourSecurePass123! \
  --permanent
```

## Access CloudWise

1. Open CloudFront URL from CDK output
2. Login with credentials created above
3. Explore the dashboard!

## Test API

```bash
# Get token (login via UI first, check browser localStorage)
TOKEN="<your-jwt-token>"

# Test costs endpoint
curl -X GET "https://<your-api-url>/prod/costs" \
  -H "Authorization: Bearer $TOKEN"
```

## Troubleshooting

**Issue**: CDK deploy fails
```bash
# Solution: Check AWS credentials
aws sts get-caller-identity
```

**Issue**: Frontend shows blank page
```bash
# Solution: Check browser console, verify .env values
```

**Issue**: API returns 401
```bash
# Solution: Token expired, login again
```

## Next Steps

1. ✅ Read [README.md](README.md) for full documentation
2. ✅ Check [API_DOCUMENTATION.md](API_DOCUMENTATION.md) for API details
3. ✅ Review [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) for advanced setup
4. ✅ Explore [DEMO_DATA.md](DEMO_DATA.md) for user flows

## Clean Up

To remove all resources:

```bash
cd infra
cdk destroy --all
```

## Support

- Check CloudWatch logs for errors
- Review [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) troubleshooting section
- Open GitHub issue with details

---

**Estimated Time**: 15 minutes
**Estimated Cost**: $15-30/month
**Difficulty**: Intermediate

Happy cost optimizing! 🚀
