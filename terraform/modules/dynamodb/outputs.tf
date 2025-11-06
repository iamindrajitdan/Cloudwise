output "costs_table_name" {
  value = aws_dynamodb_table.costs.name
}

output "costs_table_arn" {
  value = aws_dynamodb_table.costs.arn
}

output "users_table_name" {
  value = aws_dynamodb_table.users.name
}

output "users_table_arn" {
  value = aws_dynamodb_table.users.arn
}

output "alerts_table_name" {
  value = aws_dynamodb_table.alerts.name
}

output "alerts_table_arn" {
  value = aws_dynamodb_table.alerts.arn
}

output "recommendations_table_name" {
  value = aws_dynamodb_table.recommendations.name
}

output "recommendations_table_arn" {
  value = aws_dynamodb_table.recommendations.arn
}
