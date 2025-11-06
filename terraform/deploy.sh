#!/bin/bash
# Quick deploy script

ENV=${1:-dev}

echo "Deploying CloudWise to $ENV environment..."

# Initialize
terraform init

# Plan
terraform plan -var-file=environments/$ENV/terraform.tfvars -out=tfplan

# Apply
read -p "Apply changes? (yes/no): " confirm
if [ "$confirm" == "yes" ]; then
  terraform apply tfplan
  
  echo ""
  echo "Deployment complete!"
  echo ""
  echo "Outputs:"
  terraform output
else
  echo "Deployment cancelled"
fi
