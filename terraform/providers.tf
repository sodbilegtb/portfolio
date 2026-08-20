provider "aws" {
  region = var.aws_region

  default_tags {
    tags = {
      Project   = "portfolio"
      ManagedBy = "terraform"
    }
  }
}

# CloudFront akzeptiert ACM-Zertifikate ausschließlich aus us-east-1,
# unabhängig davon, wo der Rest der Infrastruktur liegt.
provider "aws" {
  alias  = "us_east_1"
  region = "us-east-1"

  default_tags {
    tags = {
      Project   = "portfolio"
      ManagedBy = "terraform"
    }
  }
}
