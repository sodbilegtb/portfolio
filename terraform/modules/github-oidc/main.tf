terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 6.0"
    }
  }
}

# ---------------------------------------------------------------------------
#  GitHub Actions authentifiziert sich per OpenID Connect. Dadurch liegen
#  keine langlebigen Access Keys im Repository — GitHub tauscht bei jedem Lauf
#  ein kurzlebiges Token gegen temporäre AWS-Credentials.
# ---------------------------------------------------------------------------

# Pro AWS-Account darf es diesen Provider nur einmal geben. Falls er schon
# existiert (z. B. aus einem anderen Projekt), importieren statt neu anlegen:
#   terraform import module.deploy_role.aws_iam_openid_connect_provider.github \
#     arn:aws:iam::<ACCOUNT-ID>:oidc-provider/token.actions.githubusercontent.com
resource "aws_iam_openid_connect_provider" "github" {
  url            = "https://token.actions.githubusercontent.com"
  client_id_list = ["sts.amazonaws.com"]

  # AWS prüft den Fingerabdruck bei GitHub inzwischen selbst; das Feld ist
  # aber weiterhin Pflicht.
  thumbprint_list = ["6938fd4d98bab03faadb97b34396831e3780aea1"]
}

# GitHub stellt den sub-Claim in zwei Formaten aus:
#   klassisch:  repo:owner/repo:ref:refs/heads/main
#   immutable:  repo:owner@<owner-id>/repo@<repo-id>:ref:refs/heads/main
# Das immutable Format ist an die numerischen IDs gebunden und übersteht
# Umbenennungen, ohne dass ein fremdes Repo mit gleichem Namen die Rolle
# übernehmen kann. Den Präfix liefert:
#   gh api repos/<owner>/<repo>/actions/oidc/customization/sub
locals {
  allowed_subjects = compact([
    "repo:${var.github_repository}:ref:refs/heads/${var.github_branch}",
    var.github_oidc_subject_prefix == null ? null : "${var.github_oidc_subject_prefix}:ref:refs/heads/${var.github_branch}",
  ])
}

data "aws_iam_policy_document" "assume_role" {
  statement {
    effect  = "Allow"
    actions = ["sts:AssumeRoleWithWebIdentity"]

    principals {
      type        = "Federated"
      identifiers = [aws_iam_openid_connect_provider.github.arn]
    }

    condition {
      test     = "StringEquals"
      variable = "token.actions.githubusercontent.com:aud"
      values   = ["sts.amazonaws.com"]
    }

    # Ohne diese Bedingung könnte JEDES GitHub-Repository die Rolle annehmen.
    # Sie beschränkt den Zugriff auf genau dieses Repo und diesen Branch.
    condition {
      test     = "StringEquals"
      variable = "token.actions.githubusercontent.com:sub"
      values   = local.allowed_subjects
    }
  }
}

resource "aws_iam_role" "deploy" {
  name                 = "${var.project_name}-github-deploy"
  description          = "Deployment-Rolle für GitHub Actions (${var.github_repository})"
  assume_role_policy   = data.aws_iam_policy_document.assume_role.json
  max_session_duration = 3600
}

# Genau die Rechte, die der Workflow braucht — nicht mehr.
data "aws_iam_policy_document" "deploy" {
  statement {
    sid    = "ListSiteBucket"
    effect = "Allow"
    actions = [
      "s3:ListBucket",
      "s3:GetBucketLocation",
    ]
    resources = [var.bucket_arn]
  }

  statement {
    sid    = "WriteSiteObjects"
    effect = "Allow"
    actions = [
      "s3:GetObject",
      "s3:PutObject",
      "s3:DeleteObject",
    ]
    resources = ["${var.bucket_arn}/*"]
  }

  statement {
    sid    = "InvalidateCdnCache"
    effect = "Allow"
    actions = [
      "cloudfront:CreateInvalidation",
      "cloudfront:GetInvalidation",
    ]
    resources = [var.cloudfront_distribution_arn]
  }
}

resource "aws_iam_role_policy" "deploy" {
  name   = "${var.project_name}-deploy"
  role   = aws_iam_role.deploy.id
  policy = data.aws_iam_policy_document.deploy.json
}
