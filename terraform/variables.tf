variable "aws_region" {
  description = "Region für S3 und die übrigen Ressourcen."
  type        = string
  default     = "eu-central-1"
}

variable "project_name" {
  description = "Präfix für Ressourcennamen."
  type        = string
  default     = "sodbileg-portfolio"
}

variable "domain_name" {
  description = "Hauptdomain der Seite, z. B. sodbileg.dev. Leer lassen, um die Seite vorerst nur über die CloudFront-URL auszuliefern."
  type        = string
  default     = ""
}

variable "subject_alternative_names" {
  description = "Weitere Domains im Zertifikat, üblicherweise www."
  type        = list(string)
  default     = []
}

variable "create_hosted_zone" {
  description = "true legt die Route-53-Hosted-Zone selbst an (Schritt 1 des Domain-Setups)."
  type        = bool
  default     = false
}

variable "route53_zone_id" {
  description = "ID einer bereits bestehenden Hosted Zone. Nur nötig, wenn create_hosted_zone = false ist."
  type        = string
  default     = ""
}

variable "attach_domain" {
  description = "Schritt 2: Zertifikat, CloudFront-Aliase und DNS-Records anlegen. Erst auf true setzen, wenn die Nameserver beim Registrar auf Route 53 zeigen."
  type        = bool
  default     = false
}

variable "github_repository" {
  description = "Repository, das deployen darf, im Format owner/repo."
  type        = string
}

variable "github_branch" {
  description = "Branch, aus dem deployed werden darf."
  type        = string
  default     = "main"
}

variable "github_oidc_subject_prefix" {
  description = "Präfix des immutable OIDC-sub-Claims (repo:owner@<id>/repo@<id>). Ermitteln mit: gh api repos/<owner>/<repo>/actions/oidc/customization/sub"
  type        = string
  default     = null
}

variable "price_class" {
  description = "CloudFront-Preisklasse. PriceClass_100 deckt Europa und Nordamerika ab und ist am günstigsten."
  type        = string
  default     = "PriceClass_100"
}
