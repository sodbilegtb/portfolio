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

  # Der State liegt in S3, nicht lokal: versioniert, verschlüsselt und nicht
  # an diesen Rechner gebunden. use_lockfile sperrt ihn über eine Lock-Datei
  # im selben Bucket — eine DynamoDB-Tabelle braucht es dafür nicht mehr.
  backend "s3" {
    bucket       = "sodbileg-tfstate"
    key          = "portfolio/terraform.tfstate"
    region       = "eu-central-1"
    encrypt      = true
    use_lockfile = true
  }
}
