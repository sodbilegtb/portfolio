output "bucket_name" {
  description = "Name des S3-Buckets — als Secret AWS_S3_BUCKET in GitHub hinterlegen."
  value       = module.site.bucket_name
}

output "cloudfront_distribution_id" {
  description = "Verteilungs-ID — als Secret AWS_CLOUDFRONT_DISTRIBUTION_ID hinterlegen."
  value       = module.site.distribution_id
}

output "cloudfront_domain_name" {
  description = "Direkte CloudFront-URL, funktioniert auch ohne eigene Domain."
  value       = module.site.distribution_domain_name
}

output "deploy_role_arn" {
  description = "IAM-Rolle für GitHub Actions — als Secret AWS_ROLE_ARN hinterlegen."
  value       = module.deploy_role.role_arn
}

output "site_url" {
  description = "Adresse, unter der die Seite erreichbar ist."
  value       = local.domain_live ? "https://${var.domain_name}" : "https://${module.site.distribution_domain_name}"
}

output "nameservers" {
  description = "Schritt 1: diese vier Werte bei Namecheap unter Custom DNS eintragen."
  value       = module.site.nameservers
}

output "hosted_zone_id" {
  value = module.site.hosted_zone_id
}
