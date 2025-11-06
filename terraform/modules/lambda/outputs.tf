output "get_costs_invoke_arn" {
  value = aws_lambda_function.get_costs.invoke_arn
}

output "get_costs_function_name" {
  value = aws_lambda_function.get_costs.function_name
}

output "get_optimizations_invoke_arn" {
  value = aws_lambda_function.get_optimizations.invoke_arn
}

output "get_optimizations_function_name" {
  value = aws_lambda_function.get_optimizations.function_name
}

output "detect_anomalies_invoke_arn" {
  value = aws_lambda_function.detect_anomalies.invoke_arn
}

output "detect_anomalies_function_name" {
  value = aws_lambda_function.detect_anomalies.function_name
}

output "cost_estimate_invoke_arn" {
  value = aws_lambda_function.cost_estimate.invoke_arn
}

output "cost_estimate_function_name" {
  value = aws_lambda_function.cost_estimate.function_name
}

output "get_allocations_invoke_arn" {
  value = aws_lambda_function.get_allocations.invoke_arn
}

output "get_allocations_function_name" {
  value = aws_lambda_function.get_allocations.function_name
}

output "savings_plan_analyzer_invoke_arn" {
  value = aws_lambda_function.savings_plan_analyzer.invoke_arn
}

output "savings_plan_analyzer_function_name" {
  value = aws_lambda_function.savings_plan_analyzer.function_name
}

output "cost_forecast_invoke_arn" {
  value = aws_lambda_function.cost_forecast.invoke_arn
}

output "cost_forecast_function_name" {
  value = aws_lambda_function.cost_forecast.function_name
}

output "multi_account_consolidation_invoke_arn" {
  value = aws_lambda_function.multi_account_consolidation.invoke_arn
}

output "multi_account_consolidation_function_name" {
  value = aws_lambda_function.multi_account_consolidation.function_name
}

output "tagging_compliance_invoke_arn" {
  value = aws_lambda_function.tagging_compliance.invoke_arn
}

output "tagging_compliance_function_name" {
  value = aws_lambda_function.tagging_compliance.function_name
}

output "spot_instance_advisor_invoke_arn" {
  value = aws_lambda_function.spot_instance_advisor.invoke_arn
}

output "spot_instance_advisor_function_name" {
  value = aws_lambda_function.spot_instance_advisor.function_name
}
