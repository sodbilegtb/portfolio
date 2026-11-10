locals {
  # Die Domain ist erst dann wirklich aktiv, wenn Schritt 2 gelaufen ist.
  domain_live = var.attach_domain && var.domain_name != ""
}

module "site" {
  source = "./modules/static-site"

  providers = {
    aws           = aws
    aws.us_east_1 = aws.us_east_1
  }

  project_name              = var.project_name
  domain_name               = var.domain_name
  subject_alternative_names = var.subject_alternative_names
  create_hosted_zone        = var.create_hosted_zone
  route53_zone_id           = var.route53_zone_id
  attach_domain             = var.attach_domain
  price_class               = var.price_class
}

module "deploy_role" {
  source = "./modules/github-oidc"

  project_name                = var.project_name
  github_repository           = var.github_repository
  github_branch               = var.github_branch
  github_oidc_subject_prefix  = var.github_oidc_subject_prefix
  bucket_arn                  = module.site.bucket_arn
  cloudfront_distribution_arn = module.site.distribution_arn
}
