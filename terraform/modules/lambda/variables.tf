variable "environment" {
  type = string
}

variable "project_name" {
  type = string
}

variable "aws_region" {
  type = string
}

variable "costs_table_name" {
  type = string
}

variable "users_table_name" {
  type = string
}

variable "alerts_table_name" {
  type = string
}

variable "recommendations_table_name" {
  type = string
}

variable "costs_table_arn" {
  type = string
}

variable "users_table_arn" {
  type = string
}

variable "alerts_table_arn" {
  type = string
}

variable "recommendations_table_arn" {
  type = string
}

variable "anomaly_threshold_percent" {
  type = string
}
