terraform {
  # use_lockfile (S3-natives State-Locking) gibt es ab Terraform 1.11 —
  # damit braucht man keine separate DynamoDB-Tabelle mehr.
  required_version = ">= 1.11"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 6.0"
    }
  }

  # Erst nach `terraform -chdir=bootstrap apply` einkommentieren und
  # danach `terraform init -migrate-state` ausführen.
  # backend "s3" {
  #   bucket       = "sodbileg-tfstate"   # Ausgabe von bootstrap
  #   key          = "portfolio/terraform.tfstate"
  #   region       = "eu-central-1"
  #   encrypt      = true
  #   use_lockfile = true
  # }
}
