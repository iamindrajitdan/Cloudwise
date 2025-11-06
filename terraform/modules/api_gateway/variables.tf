variable "environment" {
  type = string
}

variable "project_name" {
  type = string
}

variable "aws_region" {
  type = string
}

variable "cognito_user_pool_arn" {
  type = string
}

variable "lambda_functions" {
  type = object({
    get_costs                    = string
    get_optimizations            = string
    detect_anomalies             = string
    cost_estimate                = string
    get_allocations              = string
    savings_plan_analyzer        = string
    cost_forecast                = string
    multi_account_consolidation  = string
    tagging_compliance           = string
    spot_instance_advisor        = string
  })
}

variable "lambda_function_names" {
  type = object({
    get_costs                    = string
    get_optimizations            = string
    detect_anomalies             = string
    cost_estimate                = string
    get_allocations              = string
    savings_plan_analyzer        = string
    cost_forecast                = string
    multi_account_consolidation  = string
    tagging_compliance           = string
    spot_instance_advisor        = string
  })
}
