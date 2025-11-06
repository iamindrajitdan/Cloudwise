data "archive_file" "lambda_zip" {
  type        = "zip"
  source_dir  = "${path.root}/../backend"
  output_path = "${path.root}/lambda_function.zip"
}

resource "aws_iam_role" "lambda_role" {
  name = "${var.project_name}-${var.environment}-lambda-role"

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Action = "sts:AssumeRole"
      Effect = "Allow"
      Principal = {
        Service = "lambda.amazonaws.com"
      }
    }]
  })
}

resource "aws_iam_role_policy_attachment" "lambda_basic" {
  role       = aws_iam_role.lambda_role.name
  policy_arn = "arn:aws:iam::aws:policy/service-role/AWSLambdaBasicExecutionRole"
}

resource "aws_iam_role_policy_attachment" "lambda_xray" {
  role       = aws_iam_role.lambda_role.name
  policy_arn = "arn:aws:iam::aws:policy/AWSXRayDaemonWriteAccess"
}

resource "aws_iam_role_policy" "lambda_dynamodb" {
  name = "${var.project_name}-${var.environment}-lambda-dynamodb"
  role = aws_iam_role.lambda_role.id

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Effect = "Allow"
      Action = [
        "dynamodb:PutItem",
        "dynamodb:GetItem",
        "dynamodb:Query",
        "dynamodb:Scan",
        "dynamodb:UpdateItem"
      ]
      Resource = [
        var.costs_table_arn,
        var.users_table_arn,
        var.alerts_table_arn,
        var.recommendations_table_arn
      ]
    }]
  })
}

resource "aws_iam_role_policy" "lambda_cost_explorer" {
  name = "${var.project_name}-${var.environment}-lambda-ce"
  role = aws_iam_role.lambda_role.id

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Effect = "Allow"
      Action = [
        "ce:GetCostAndUsage",
        "ce:GetCostForecast"
      ]
      Resource = "*"
    }]
  })
}

resource "aws_lambda_function" "get_costs" {
  filename         = data.archive_file.lambda_zip.output_path
  function_name    = "${var.project_name}-${var.environment}-get-costs"
  role            = aws_iam_role.lambda_role.arn
  handler         = "src/functions/get-costs.handler"
  source_code_hash = data.archive_file.lambda_zip.output_base64sha256
  runtime         = "nodejs20.x"
  timeout         = 30
  memory_size     = 512

  environment {
    variables = {
      DYNAMODB_TABLE_COSTS           = var.costs_table_name
      DYNAMODB_TABLE_USERS           = var.users_table_name
      DYNAMODB_TABLE_ALERTS          = var.alerts_table_name
      DYNAMODB_TABLE_RECOMMENDATIONS = var.recommendations_table_name
      ANOMALY_THRESHOLD_PERCENT      = var.anomaly_threshold_percent
      AWS_REGION                     = var.aws_region
    }
  }

  tracing_config {
    mode = "Active"
  }
}

resource "aws_lambda_function" "get_optimizations" {
  filename         = data.archive_file.lambda_zip.output_path
  function_name    = "${var.project_name}-${var.environment}-get-optimizations"
  role            = aws_iam_role.lambda_role.arn
  handler         = "src/functions/get-optimizations.handler"
  source_code_hash = data.archive_file.lambda_zip.output_base64sha256
  runtime         = "nodejs20.x"
  timeout         = 30
  memory_size     = 512

  environment {
    variables = {
      DYNAMODB_TABLE_COSTS           = var.costs_table_name
      DYNAMODB_TABLE_USERS           = var.users_table_name
      DYNAMODB_TABLE_ALERTS          = var.alerts_table_name
      DYNAMODB_TABLE_RECOMMENDATIONS = var.recommendations_table_name
      ANOMALY_THRESHOLD_PERCENT      = var.anomaly_threshold_percent
      AWS_REGION                     = var.aws_region
    }
  }

  tracing_config {
    mode = "Active"
  }
}

resource "aws_lambda_function" "detect_anomalies" {
  filename         = data.archive_file.lambda_zip.output_path
  function_name    = "${var.project_name}-${var.environment}-detect-anomalies"
  role            = aws_iam_role.lambda_role.arn
  handler         = "src/functions/detect-anomalies.handler"
  source_code_hash = data.archive_file.lambda_zip.output_base64sha256
  runtime         = "nodejs20.x"
  timeout         = 30
  memory_size     = 512

  environment {
    variables = {
      DYNAMODB_TABLE_COSTS           = var.costs_table_name
      DYNAMODB_TABLE_USERS           = var.users_table_name
      DYNAMODB_TABLE_ALERTS          = var.alerts_table_name
      DYNAMODB_TABLE_RECOMMENDATIONS = var.recommendations_table_name
      ANOMALY_THRESHOLD_PERCENT      = var.anomaly_threshold_percent
      AWS_REGION                     = var.aws_region
    }
  }

  tracing_config {
    mode = "Active"
  }
}

resource "aws_lambda_function" "cost_estimate" {
  filename         = data.archive_file.lambda_zip.output_path
  function_name    = "${var.project_name}-${var.environment}-cost-estimate"
  role            = aws_iam_role.lambda_role.arn
  handler         = "src/functions/cost-estimate.handler"
  source_code_hash = data.archive_file.lambda_zip.output_base64sha256
  runtime         = "nodejs20.x"
  timeout         = 10
  memory_size     = 256

  environment {
    variables = {
      DYNAMODB_TABLE_COSTS           = var.costs_table_name
      DYNAMODB_TABLE_USERS           = var.users_table_name
      DYNAMODB_TABLE_ALERTS          = var.alerts_table_name
      DYNAMODB_TABLE_RECOMMENDATIONS = var.recommendations_table_name
      ANOMALY_THRESHOLD_PERCENT      = var.anomaly_threshold_percent
      AWS_REGION                     = var.aws_region
    }
  }

  tracing_config {
    mode = "Active"
  }
}

resource "aws_lambda_function" "get_allocations" {
  filename         = data.archive_file.lambda_zip.output_path
  function_name    = "${var.project_name}-${var.environment}-get-allocations"
  role            = aws_iam_role.lambda_role.arn
  handler         = "src/functions/get-allocations.handler"
  source_code_hash = data.archive_file.lambda_zip.output_base64sha256
  runtime         = "nodejs20.x"
  timeout         = 30
  memory_size     = 512

  environment {
    variables = {
      DYNAMODB_TABLE_COSTS           = var.costs_table_name
      DYNAMODB_TABLE_USERS           = var.users_table_name
      DYNAMODB_TABLE_ALERTS          = var.alerts_table_name
      DYNAMODB_TABLE_RECOMMENDATIONS = var.recommendations_table_name
      ANOMALY_THRESHOLD_PERCENT      = var.anomaly_threshold_percent
      AWS_REGION                     = var.aws_region
    }
  }

  tracing_config {
    mode = "Active"
  }
}

resource "aws_cloudwatch_log_group" "get_costs" {
  name              = "/aws/lambda/${aws_lambda_function.get_costs.function_name}"
  retention_in_days = 7
}

resource "aws_cloudwatch_log_group" "get_optimizations" {
  name              = "/aws/lambda/${aws_lambda_function.get_optimizations.function_name}"
  retention_in_days = 7
}

resource "aws_cloudwatch_log_group" "detect_anomalies" {
  name              = "/aws/lambda/${aws_lambda_function.detect_anomalies.function_name}"
  retention_in_days = 7
}

resource "aws_cloudwatch_log_group" "cost_estimate" {
  name              = "/aws/lambda/${aws_lambda_function.cost_estimate.function_name}"
  retention_in_days = 7
}

resource "aws_cloudwatch_log_group" "get_allocations" {
  name              = "/aws/lambda/${aws_lambda_function.get_allocations.function_name}"
  retention_in_days = 7
}

resource "aws_cloudwatch_metric_alarm" "lambda_errors" {
  alarm_name          = "${var.project_name}-${var.environment}-lambda-errors"
  comparison_operator = "GreaterThanThreshold"
  evaluation_periods  = 1
  metric_name         = "Errors"
  namespace           = "AWS/Lambda"
  period              = 300
  statistic           = "Sum"
  threshold           = 5
  alarm_description   = "Alert on Lambda errors"
  treat_missing_data  = "notBreaching"
}
