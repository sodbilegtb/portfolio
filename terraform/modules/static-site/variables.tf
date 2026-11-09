variable "project_name" {
  type = string
}

variable "domain_name" {
  description = "Hauptdomain, z. B. sodbilegt.dev. Leer = nur CloudFront-URL."
  type        = string
  default     = ""
}

variable "subject_alternative_names" {
  description = "Weitere Domains im Zertifikat, üblicherweise www."
  type        = list(string)
  default     = []
}

variable "create_hosted_zone" {
  description = "true legt die Route-53-Hosted-Zone an. Nur einmal nötig; danach stehen die Nameserver im Output."
  type        = bool
  default     = false
}

variable "route53_zone_id" {
  description = "ID einer bereits bestehenden Hosted Zone. Nur nötig, wenn create_hosted_zone = false ist."
  type        = string
  default     = ""
}

variable "attach_domain" {
  description = <<-EOT
    Schritt 2 des Domain-Setups. Erst auf true setzen, wenn die Nameserver
    der Domain beim Registrar auf Route 53 zeigen — sonst findet ACM den
    Validierungseintrag nicht und `apply` läuft in einen Timeout.
  EOT
  type        = bool
  default     = false
}

variable "price_class" {
  type    = string
  default = "PriceClass_100"
}
