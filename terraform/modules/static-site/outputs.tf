output "bucket_name" {
  value = aws_s3_bucket.site.id
}

output "bucket_arn" {
  value = aws_s3_bucket.site.arn
}

output "distribution_id" {
  value = aws_cloudfront_distribution.site.id
}

output "distribution_arn" {
  value = aws_cloudfront_distribution.site.arn
}

output "distribution_domain_name" {
  value = aws_cloudfront_distribution.site.domain_name
}

output "hosted_zone_id" {
  value = local.zone_id
}

output "nameservers" {
  description = "Diese vier Eintraege beim Registrar als Custom DNS hinterlegen."
  value       = var.create_hosted_zone && local.has_domain ? aws_route53_zone.site[0].name_servers : []
}
