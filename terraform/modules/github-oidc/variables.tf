variable "project_name" {
  type = string
}

variable "github_repository" {
  description = "owner/repo"
  type        = string
}

variable "github_branch" {
  type    = string
  default = "main"
}

variable "bucket_arn" {
  type = string
}

variable "cloudfront_distribution_arn" {
  type = string
}
