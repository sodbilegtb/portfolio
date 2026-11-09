terraform {
  required_providers {
    aws = {
      source                = "hashicorp/aws"
      version               = "~> 6.0"
      configuration_aliases = [aws.us_east_1]
    }
  }
}

locals {
  has_domain = var.domain_name != ""

  # Zone entweder selbst angelegt oder von aussen hereingereicht.
  zone_id = var.create_hosted_zone && local.has_domain ? aws_route53_zone.site[0].zone_id : var.route53_zone_id

  # Zertifikat, Aliase und DNS-Records entstehen erst in Schritt 2 —
  # vorher zeigen die Nameserver der Domain noch nicht auf Route 53.
  attach = var.attach_domain && local.has_domain

  all_domains = local.attach ? concat([var.domain_name], var.subject_alternative_names) : []
}

# ---------------------------------------------------------------------------
#  Route 53 Hosted Zone. Kostet 0,50 USD im Monat.
#  Nach dem ersten Apply stehen die vier Nameserver im Output und muessen
#  beim Registrar (Namecheap) als Custom DNS eingetragen werden.
# ---------------------------------------------------------------------------
resource "aws_route53_zone" "site" {
  count = var.create_hosted_zone && local.has_domain ? 1 : 0
  name  = var.domain_name

  # Ohne diesen Schutz wuerde ein versehentliches destroy die Zone loeschen —
  # eine neue Zone bekommt andere Nameserver, und die Domain waere offline,
  # bis sie beim Registrar erneut umgestellt ist.
  lifecycle {
    prevent_destroy = true
  }
}

# S3-Bucketnamen müssen weltweit eindeutig sein. Die Account-ID als Suffix
# garantiert das, ohne bei jedem Plan einen neuen Zufallswert zu erzeugen.
data "aws_caller_identity" "current" {}

# ---------------------------------------------------------------------------
#  S3 — speichert die exportierten Dateien. Der Bucket ist vollständig privat;
#  öffentlich erreichbar ist ausschließlich CloudFront.
# ---------------------------------------------------------------------------

resource "aws_s3_bucket" "site" {
  bucket = "${var.project_name}-${data.aws_caller_identity.current.account_id}"
}

resource "aws_s3_bucket_public_access_block" "site" {
  bucket = aws_s3_bucket.site.id

  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}

resource "aws_s3_bucket_ownership_controls" "site" {
  bucket = aws_s3_bucket.site.id

  rule {
    object_ownership = "BucketOwnerEnforced"
  }
}

resource "aws_s3_bucket_server_side_encryption_configuration" "site" {
  bucket = aws_s3_bucket.site.id

  rule {
    apply_server_side_encryption_by_default {
      sse_algorithm = "AES256"
    }
  }
}

resource "aws_s3_bucket_versioning" "site" {
  bucket = aws_s3_bucket.site.id

  versioning_configuration {
    status = "Enabled"
  }
}

# Alte Objektversionen nach 30 Tagen aufräumen, damit der Bucket nicht wächst.
resource "aws_s3_bucket_lifecycle_configuration" "site" {
  bucket     = aws_s3_bucket.site.id
  depends_on = [aws_s3_bucket_versioning.site]

  rule {
    id     = "expire-noncurrent-versions"
    status = "Enabled"

    filter {}

    noncurrent_version_expiration {
      noncurrent_days = 30
    }

    abort_incomplete_multipart_upload {
      days_after_initiation = 7
    }
  }
}

# ---------------------------------------------------------------------------
#  CloudFront — CDN, HTTPS und der einzige Zugriffsweg auf den Bucket.
# ---------------------------------------------------------------------------

# Origin Access Control ersetzt die alte Origin Access Identity und
# signiert die Anfragen an S3 mit SigV4.
resource "aws_cloudfront_origin_access_control" "site" {
  name                              = "${var.project_name}-oac"
  description                       = "Zugriff auf den privaten S3-Bucket"
  origin_access_control_origin_type = "s3"
  signing_behavior                  = "always"
  signing_protocol                  = "sigv4"
}

resource "aws_cloudfront_function" "rewrite_index" {
  name    = "${var.project_name}-rewrite-index"
  runtime = "cloudfront-js-2.0"
  comment = "Haengt index.html an Verzeichnispfade an"
  publish = true
  code    = file("${path.module}/functions/rewrite-index.js")
}

# Sicherheits-Header, die sonst niemand setzt, weil kein Server dazwischen ist.
resource "aws_cloudfront_response_headers_policy" "security" {
  name = "${var.project_name}-security-headers"

  security_headers_config {
    strict_transport_security {
      access_control_max_age_sec = 63072000
      include_subdomains         = true
      preload                    = true
      override                   = true
    }

    content_type_options {
      override = true
    }

    frame_options {
      frame_option = "DENY"
      override     = true
    }

    referrer_policy {
      referrer_policy = "strict-origin-when-cross-origin"
      override        = true
    }

    xss_protection {
      mode_block = true
      protection = true
      override   = true
    }
  }
}

resource "aws_cloudfront_distribution" "site" {
  enabled             = true
  is_ipv6_enabled     = true
  default_root_object = "index.html"
  price_class         = var.price_class
  comment             = "${var.project_name} static site"
  aliases             = local.all_domains

  origin {
    domain_name              = aws_s3_bucket.site.bucket_regional_domain_name
    origin_id                = "s3-${aws_s3_bucket.site.id}"
    origin_access_control_id = aws_cloudfront_origin_access_control.site.id
  }

  default_cache_behavior {
    target_origin_id       = "s3-${aws_s3_bucket.site.id}"
    viewer_protocol_policy = "redirect-to-https"
    allowed_methods        = ["GET", "HEAD", "OPTIONS"]
    cached_methods         = ["GET", "HEAD"]
    compress               = true

    # AWS-Managed-Policies: CachingOptimized bzw. CORS-S3Origin.
    cache_policy_id            = "658327ea-f89d-4fab-a63d-7e88639e58f6"
    origin_request_policy_id   = "88a5eaf4-2fd4-4709-b370-b4c650ea3fcf"
    response_headers_policy_id = aws_cloudfront_response_headers_policy.security.id

    function_association {
      event_type   = "viewer-request"
      function_arn = aws_cloudfront_function.rewrite_index.arn
    }
  }

  # Unbekannte Pfade zeigen die 404-Seite von Next.js statt einer S3-Fehlermeldung.
  custom_error_response {
    error_code            = 403
    response_code         = 404
    response_page_path    = "/404.html"
    error_caching_min_ttl = 60
  }

  custom_error_response {
    error_code            = 404
    response_code         = 404
    response_page_path    = "/404.html"
    error_caching_min_ttl = 60
  }

  restrictions {
    geo_restriction {
      restriction_type = "none"
    }
  }

  viewer_certificate {
    # Ohne eigene Domain nutzt CloudFront sein Standardzertifikat.
    cloudfront_default_certificate = local.attach ? null : true
    acm_certificate_arn            = local.attach ? aws_acm_certificate_validation.site[0].certificate_arn : null
    ssl_support_method             = local.attach ? "sni-only" : null
    minimum_protocol_version       = local.attach ? "TLSv1.2_2021" : null
  }
}

# Nur CloudFront darf aus dem Bucket lesen — und auch nur diese Verteilung.
data "aws_iam_policy_document" "bucket" {
  statement {
    sid     = "AllowCloudFrontRead"
    effect  = "Allow"
    actions = ["s3:GetObject"]

    principals {
      type        = "Service"
      identifiers = ["cloudfront.amazonaws.com"]
    }

    resources = ["${aws_s3_bucket.site.arn}/*"]

    condition {
      test     = "StringEquals"
      variable = "AWS:SourceArn"
      values   = [aws_cloudfront_distribution.site.arn]
    }
  }
}

resource "aws_s3_bucket_policy" "site" {
  bucket     = aws_s3_bucket.site.id
  policy     = data.aws_iam_policy_document.bucket.json
  depends_on = [aws_s3_bucket_public_access_block.site]
}

# ---------------------------------------------------------------------------
#  TLS-Zertifikat und DNS — nur wenn eine eigene Domain gesetzt ist.
# ---------------------------------------------------------------------------

resource "aws_acm_certificate" "site" {
  count    = local.attach ? 1 : 0
  provider = aws.us_east_1

  domain_name               = var.domain_name
  subject_alternative_names = var.subject_alternative_names
  validation_method         = "DNS"

  lifecycle {
    create_before_destroy = true
  }
}

# Für jede Domain im Zertifikat einen CNAME zur Validierung anlegen.
resource "aws_route53_record" "validation" {
  for_each = local.attach ? {
    for o in aws_acm_certificate.site[0].domain_validation_options : o.domain_name => {
      name   = o.resource_record_name
      record = o.resource_record_value
      type   = o.resource_record_type
    }
  } : {}

  zone_id         = local.zone_id
  name            = each.value.name
  type            = each.value.type
  records         = [each.value.record]
  ttl             = 60
  allow_overwrite = true
}

resource "aws_acm_certificate_validation" "site" {
  count    = local.attach ? 1 : 0
  provider = aws.us_east_1

  certificate_arn         = aws_acm_certificate.site[0].arn
  validation_record_fqdns = [for r in aws_route53_record.validation : r.fqdn]
}

# A- und AAAA-Alias-Records für jede Domain auf die Verteilung.
resource "aws_route53_record" "ipv4" {
  for_each = toset(local.all_domains)

  zone_id = local.zone_id
  name    = each.value
  type    = "A"

  alias {
    name                   = aws_cloudfront_distribution.site.domain_name
    zone_id                = aws_cloudfront_distribution.site.hosted_zone_id
    evaluate_target_health = false
  }
}

resource "aws_route53_record" "ipv6" {
  for_each = toset(local.all_domains)

  zone_id = local.zone_id
  name    = each.value
  type    = "AAAA"

  alias {
    name                   = aws_cloudfront_distribution.site.domain_name
    zone_id                = aws_cloudfront_distribution.site.hosted_zone_id
    evaluate_target_health = false
  }
}
