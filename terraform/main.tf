# ============================================================================
# CloudWise - Main Terraform Configuration
# ============================================================================
# This is the root module that orchestrates all infrastructure components
# It creates: DynamoDB tables, Cognito auth, Lambda functions, API Gateway,
# S3 bucket, and CloudFront distribution for the CloudWise application
# ============================================================================

# Common tags applied to all resources for cost tracking and organization
locals {
  common_tags = {
    Project     = var.project_name     # Used for cost allocation
    Environment = var.environment      # dev, staging, or prod
  }
}

# ============================================================================
# DATA LAYER - DynamoDB Tables
# ============================================================================
# Creates 4 DynamoDB tables for storing application data:
# - costs: Multi-cloud cost data from AWS/Azure/GCP
# - users: User profiles and preferences
# - alerts: Anomaly detection alerts
# - recommendations: Cost optimization recommendations
module "dynamodb" {
  source       = "./modules/dynamodb"
  environment  = var.environment
  project_name = var.project_name
}

# ============================================================================
# AUTHENTICATION LAYER - Cognito User Pool
# ============================================================================
# Creates Cognito User Pool for user authentication
# Handles sign-up, sign-in, password policies, and JWT token generation
module "cognito" {
  source       = "./modules/cognito"
  environment  = var.environment
  project_name = var.project_name
}

# ============================================================================
# COMPUTE LAYER - Lambda Functions
# ============================================================================
# Creates 5 serverless Lambda functions for backend API:
# 1. get-costs: Fetch multi-cloud cost data
# 2. get-optimizations: Generate cost optimization recommendations
# 3. detect-anomalies: Detect cost spikes and anomalies
# 4. cost-estimate: Estimate infrastructure costs
# 5. get-allocations: Get cost allocation by tags
#
# All functions have:
# - Node.js 20 runtime
# - X-Ray tracing enabled
# - CloudWatch logging
# - IAM permissions for DynamoDB and Cost Explorer
module "lambda" {
  source       = "./modules/lambda"
  environment  = var.environment
  project_name = var.project_name
  aws_region   = var.aws_region

  # Pass DynamoDB table names for Lambda environment variables
  costs_table_name           = module.dynamodb.costs_table_name
  users_table_name           = module.dynamodb.users_table_name
  alerts_table_name          = module.dynamodb.alerts_table_name
  recommendations_table_name = module.dynamodb.recommendations_table_name

  # Pass DynamoDB ARNs for IAM policy permissions
  costs_table_arn           = module.dynamodb.costs_table_arn
  users_table_arn           = module.dynamodb.users_table_arn
  alerts_table_arn          = module.dynamodb.alerts_table_arn
  recommendations_table_arn = module.dynamodb.recommendations_table_arn

  # Anomaly detection threshold (e.g., 20 = 20% deviation)
  anomaly_threshold_percent = var.anomaly_threshold_percent
}

# ============================================================================
# API LAYER - API Gateway
# ============================================================================
# Creates REST API Gateway with:
# - Cognito authorizer (JWT token validation)
# - 5 endpoints mapped to Lambda functions
# - CORS enabled for frontend access
# - CloudWatch logging and X-Ray tracing
# - Rate limiting and throttling
module "api_gateway" {
  source                = "./modules/api_gateway"
  environment           = var.environment
  project_name          = var.project_name
  aws_region            = var.aws_region
  cognito_user_pool_arn = module.cognito.user_pool_arn

  # Map API endpoints to Lambda function ARNs
  lambda_functions = {
    get_costs                    = module.lambda.get_costs_invoke_arn
    get_optimizations            = module.lambda.get_optimizations_invoke_arn
    detect_anomalies             = module.lambda.detect_anomalies_invoke_arn
    cost_estimate                = module.lambda.cost_estimate_invoke_arn
    get_allocations              = module.lambda.get_allocations_invoke_arn
    savings_plan_analyzer        = module.lambda.savings_plan_analyzer_invoke_arn
    cost_forecast                = module.lambda.cost_forecast_invoke_arn
    multi_account_consolidation  = module.lambda.multi_account_consolidation_invoke_arn
    tagging_compliance           = module.lambda.tagging_compliance_invoke_arn
    spot_instance_advisor        = module.lambda.spot_instance_advisor_invoke_arn
  }

  # Lambda function names for permission grants
  lambda_function_names = {
    get_costs                    = module.lambda.get_costs_function_name
    get_optimizations            = module.lambda.get_optimizations_function_name
    detect_anomalies             = module.lambda.detect_anomalies_function_name
    cost_estimate                = module.lambda.cost_estimate_function_name
    get_allocations              = module.lambda.get_allocations_function_name
    savings_plan_analyzer        = module.lambda.savings_plan_analyzer_function_name
    cost_forecast                = module.lambda.cost_forecast_function_name
    multi_account_consolidation  = module.lambda.multi_account_consolidation_function_name
    tagging_compliance           = module.lambda.tagging_compliance_function_name
    spot_instance_advisor        = module.lambda.spot_instance_advisor_function_name
  }
}

# ============================================================================
# FRONTEND LAYER - S3 + CloudFront
# ============================================================================
# Creates:
# - S3 bucket for hosting React frontend (static files)
# - CloudFront CDN for global content delivery
# - HTTPS enforcement (TLS 1.2+)
# - Bucket versioning and encryption
module "s3_cloudfront" {
  source       = "./modules/s3_cloudfront"
  environment  = var.environment
  project_name = var.project_name
}
