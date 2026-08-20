# ---------------------------------------------------------------------------
#  Einmalig auszuführen, BEVOR der Haupt-State nach S3 wandert.
#  Legt den Bucket an, in dem der Terraform-State liegt.
#
#    terraform -chdir=bootstrap init
#    terraform -chdir=bootstrap apply
#
#  Danach in ../versions.tf den backend-Block einkommentieren und
#  `terraform init -migrate-state` ausführen.
# ---------------------------------------------------------------------------

terraform {
  required_version = ">= 1.11"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 6.0"
    }
  }
}

provider "aws" {
  region = var.aws_region
}

variable "aws_region" {
  type    = string
  default = "eu-central-1"
}

variable "state_bucket_name" {
  description = "Muss weltweit eindeutig sein."
  type        = string
  default     = "sodbileg-tfstate"
}

resource "aws_s3_bucket" "state" {
  bucket = var.state_bucket_name

  # Schutz vor versehentlichem Löschen: Ohne State ist die Infrastruktur
  # für Terraform unsichtbar und muss mühsam importiert werden.
  lifecycle {
    prevent_destroy = true
  }
}

resource "aws_s3_bucket_versioning" "state" {
  bucket = aws_s3_bucket.state.id

  versioning_configuration {
    status = "Enabled"
  }
}

resource "aws_s3_bucket_server_side_encryption_configuration" "state" {
  bucket = aws_s3_bucket.state.id

  rule {
    apply_server_side_encryption_by_default {
      sse_algorithm = "AES256"
    }
  }
}

resource "aws_s3_bucket_public_access_block" "state" {
  bucket = aws_s3_bucket.state.id

  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}

output "state_bucket" {
  value = aws_s3_bucket.state.id
}
