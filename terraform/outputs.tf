# ============================================================================
# CloudWise - Terraform Outputs
# ============================================================================
# Defines output values that are displayed after terraform apply
# These values are needed to configure the frontend application
# Access outputs: terraform output or terraform output -json
# ============================================================================

# API Gateway endpoint URL
# Use this URL as VITE_API_BASE_URL in frontend/.env
# Example: https://abc123.execute-api.us-east-1.amazonaws.com/prod/
output "api_gateway_url" {
  description = "API Gateway endpoint URL for frontend configuration"
  value       = module.api_gateway.api_url
}

# Cognito User Pool ID
# Use this as VITE_COGNITO_USER_POOL_ID in frontend/.env
# Example: us-east-1_ABC123XYZ
output "cognito_user_pool_id" {
  description = "Cognito User Pool ID for authentication"
  value       = module.cognito.user_pool_id
}

# Cognito App Client ID
# Use this as VITE_COGNITO_CLIENT_ID in frontend/.env
# Example: 1a2b3c4d5e6f7g8h9i0j
output "cognito_client_id" {
  description = "Cognito App Client ID for frontend authentication"
  value       = module.cognito.client_id
}

# S3 bucket name for frontend deployment
# Deploy frontend build files to this bucket
# Command: aws s3 sync build/ s3://BUCKET_NAME --delete
output "frontend_bucket_name" {
  description = "S3 bucket name for frontend deployment"
  value       = module.s3_cloudfront.bucket_name
}

# CloudFront distribution URL
# This is the public URL for accessing the application
# Example: https://d1234567890abc.cloudfront.net
output "cloudfront_url" {
  description = "CloudFront distribution URL (public application URL)"
  value       = module.s3_cloudfront.cloudfront_url
}

# CloudFront distribution ID
# Use this to invalidate cache after frontend deployment
# Command: aws cloudfront create-invalidation --distribution-id ID --paths "/*"
output "cloudfront_distribution_id" {
  description = "CloudFront distribution ID for cache invalidation"
  value       = module.s3_cloudfront.distribution_id
}

# AWS Region
# Confirms which region resources were deployed to
output "region" {
  description = "AWS Region where resources are deployed"
  value       = var.aws_region
}
