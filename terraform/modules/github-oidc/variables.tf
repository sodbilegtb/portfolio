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

variable "github_oidc_subject_prefix" {
  description = "Präfix des immutable sub-Claims, z. B. repo:owner@123/repo@456. null = nur klassisches Format."
  type        = string
  default     = null
}

variable "bucket_arn" {
  type = string
}

variable "cloudfront_distribution_arn" {
  type = string
}
