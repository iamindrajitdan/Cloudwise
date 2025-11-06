# ============================================================================
# CloudWise - Terraform Provider Configuration
# ============================================================================
# Defines Terraform version requirements, provider versions, and backend
# configuration for remote state management
# ============================================================================

terraform {
  # Require Terraform 1.10 or higher for latest features and bug fixes
  required_version = ">= 1.10"

  # Define required providers and their versions
  required_providers {
    # AWS Provider - manages all AWS resources (Lambda, DynamoDB, S3, etc.)
    aws = {
      source  = "hashicorp/aws"
      version = "6.19.0" # Latest stable version with all features
    }

    # Archive Provider - creates ZIP files for Lambda function deployment
    archive = {
      source  = "hashicorp/archive"
      version = "2.7.1" # Latest version for reliable ZIP creation
    }
  }

  # ============================================================================
  # REMOTE STATE BACKEND (S3 + DynamoDB)
  # ============================================================================
  # Stores Terraform state remotely for team collaboration
  # - S3: Stores the state file with versioning and encryption
  # - DynamoDB: Provides state locking to prevent concurrent modifications
  #
  # IMPORTANT: Uncomment this block AFTER running setup-backend.sh
  # The script creates the S3 bucket and DynamoDB table first
  # ============================================================================
  # backend "s3" {
  #   bucket         = "cloudwise-terraform-state"      # S3 bucket for state storage
  #   key            = "cloudwise/terraform.tfstate"    # Path to state file
  #   region         = "us-east-1"                      # AWS region
  #   dynamodb_table = "cloudwise-terraform-locks"     # Table for state locking
  #   encrypt        = true                             # Encrypt state at rest
  # }
}

# ============================================================================
# AWS PROVIDER CONFIGURATION
# ============================================================================
# Configures the AWS provider with region and default tags
# All resources created will automatically inherit these tags
provider "aws" {
  region = var.aws_region # AWS region from variables (default: us-east-1)

  # Default tags applied to ALL AWS resources for:
  # - Cost allocation and tracking
  # - Resource organization
  # - Compliance and governance
  default_tags {
    tags = {
      Project     = "CloudWise"      # Project identifier
      Environment = var.environment  # Environment (dev/staging/prod)
      ManagedBy   = "Terraform"      # Indicates IaC management
    }
  }
}
