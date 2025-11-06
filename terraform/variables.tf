# ============================================================================
# CloudWise - Terraform Variables
# ============================================================================
# Defines input variables for the root module
# These can be overridden via:
# - terraform.tfvars files
# - Command line: -var="variable_name=value"
# - Environment variables: TF_VAR_variable_name
# ============================================================================

# AWS Region where all resources will be created
# Default: us-east-1 (N. Virginia) - lowest cost region
variable "aws_region" {
  description = "AWS region for resource deployment"
  type        = string
  default     = "us-east-1"
}

# Environment name used for resource naming and tagging
# Allows separate dev, staging, and production environments
# Example: cloudwise-dev-costs, cloudwise-prod-costs
variable "environment" {
  description = "Environment name (dev, staging, prod)"
  type        = string
  default     = "dev"
}

# Project name used as prefix for all resource names
# Helps identify resources belonging to this project
# Example: cloudwise-dev-lambda-role
variable "project_name" {
  description = "Project name used in resource naming"
  type        = string
  default     = "cloudwise"
}

# Anomaly detection threshold percentage
# If cost deviates more than this percentage from baseline, alert is triggered
# Example: 20 means alert if cost increases/decreases by more than 20%
variable "anomaly_threshold_percent" {
  description = "Percentage threshold for cost anomaly detection (e.g., 20 = 20%)"
  type        = string
  default     = "20"
}
