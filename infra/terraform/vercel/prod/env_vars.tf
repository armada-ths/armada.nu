locals {
  # Keep credential values in Vercel, including browser API keys treated as
  # sensitive by their owning GCP workspace and the development signing secret.
  app_env_dashboard = {
    web_maps_embed_production                    = { app = "web", key = "NEXT_PUBLIC_GOOGLE_MAPS_EMBED_API_KEY", target = ["production"], sensitive = false }
    web_maps_embed_preview                       = { app = "web", key = "NEXT_PUBLIC_GOOGLE_MAPS_EMBED_API_KEY", target = ["preview"], sensitive = false }
    web_maps_embed_development                   = { app = "web", key = "NEXT_PUBLIC_GOOGLE_MAPS_EMBED_API_KEY", target = ["development"], sensitive = false }
    web_slack_sales_hook_url_production          = { app = "web", key = "SLACK_SALES_HOOK_URL", target = ["production"], sensitive = true }
    web_slack_sales_hook_url_preview_development = { app = "web", key = "SLACK_SALES_HOOK_URL", target = ["preview"], sensitive = true }
    web_flags_secret                             = { app = "web", key = "FLAGS_SECRET", target = ["production", "preview"], sensitive = true }
    web_flags_secret_development                 = { app = "web", key = "FLAGS_SECRET", target = ["development"], sensitive = false }
    web_recaptcha_secret_key_production          = { app = "web", key = "RECAPTCHA_SECRET_KEY", target = ["production"], sensitive = true }
    web_recaptcha_secret_key_preview             = { app = "web", key = "RECAPTCHA_SECRET_KEY", target = ["preview"], sensitive = true }
    web_revalidation_secret                      = { app = "web", key = "REVALIDATION_SECRET", target = ["production", "preview"], sensitive = true }
    order_submission_production                  = { app = "order", key = "LOUNGE_ORDER_SUBMISSION_SECRET", target = ["production"], sensitive = true }
    order_submission_preview                     = { app = "order", key = "LOUNGE_ORDER_TEST_SUBMISSION_SECRET", target = ["preview"], sensitive = true }
  }

  app_env_config = {
    photos_captcha_preview                                        = { app = "photos", key = "NEXT_PUBLIC_RECAPTCHA_SITE_KEY", target = ["preview"], value = "6Lc7JM8sAAAAAC0dK6SWll1QQg-c9wjft4xhEKoa" }
    photos_captcha_production                                     = { app = "photos", key = "NEXT_PUBLIC_RECAPTCHA_SITE_KEY", target = ["production"], value = "6LejNs8sAAAAAKNmLwmfvg8l-Wexkb3ihUCgqyAX" }
    web_eventro_recruitment_email_campaign_id_preview_development = { app = "web", key = "NEXT_PUBLIC_EVENTRO_RECRUITMENT_EMAIL_CAMPAIGN_ID", target = ["development", "preview"], value = "" }
    web_eventro_recruitment_email_campaign_id_production          = { app = "web", key = "NEXT_PUBLIC_EVENTRO_RECRUITMENT_EMAIL_CAMPAIGN_ID", target = ["production"], value = "1b592da0-43af-4d1b-8341-29d246008031" }
    web_eventro_recruitment_email_campaign_id_staging_branch      = { app = "web", key = "NEXT_PUBLIC_EVENTRO_RECRUITMENT_EMAIL_CAMPAIGN_ID", target = ["preview"], value = "83c272dc-388e-427e-8ca9-76bd2dca78c1", git_branch = "staging" }
    web_next_public_recaptcha_site_key_preview                    = { app = "web", key = "NEXT_PUBLIC_RECAPTCHA_SITE_KEY", target = ["preview"], value = "6Lc7JM8sAAAAAC0dK6SWll1QQg-c9wjft4xhEKoa" }
    web_next_public_recaptcha_site_key_production                 = { app = "web", key = "NEXT_PUBLIC_RECAPTCHA_SITE_KEY", target = ["production"], value = "6LejNs8sAAAAAKNmLwmfvg8l-Wexkb3ihUCgqyAX" }
    web_recaptcha_project_id_production                           = { app = "web", key = "RECAPTCHA_PROJECT_ID", target = ["preview", "production"], value = "just-sunrise-491718-m9" }
  }
}

resource "vercel_project_environment_variable" "apps" {
  for_each   = local.app_env_dashboard
  project_id = vercel_project.apps[each.value.app].id
  team_id    = var.vercel_team_id
  key        = each.value.key
  value      = ""
  target     = each.value.target
  sensitive  = each.value.sensitive

  lifecycle {
    ignore_changes = [value]
  }
}

resource "vercel_project_environment_variable" "app_config" {
  for_each   = local.app_env_config
  project_id = vercel_project.apps[each.value.app].id
  team_id    = var.vercel_team_id
  key        = each.value.key
  value      = each.value.value
  target     = each.value.target
  sensitive  = false
  git_branch = try(each.value.git_branch, null)
}

# Project variables take precedence over the shared CMS URL for Web previews.
resource "vercel_project_environment_variable" "web_staging_cms" {
  project_id = vercel_project.apps["web"].id
  team_id    = var.vercel_team_id
  key        = "NEXT_PUBLIC_API_URL"
  value      = "https://staging.cms.armada.nu"
  target     = ["preview"]
  git_branch = "staging"
  sensitive  = false
}

resource "vercel_project_environment_variable" "web_preview_cms" {
  project_id = vercel_project.apps["web"].id
  team_id    = var.vercel_team_id
  key        = "NEXT_PUBLIC_API_URL"
  value      = "https://cms.armada.nu"
  target     = ["preview"]
  sensitive  = false

  # Install the branch override before changing the default for Web previews.
  depends_on = [vercel_project_environment_variable.web_staging_cms]
}

locals {
  shared_env = {
    api_production          = { key = "NEXT_PUBLIC_API_URL", target = ["production"], value = "https://cms.armada.nu" }
    api_preview_development = { key = "NEXT_PUBLIC_API_URL", target = ["preview", "development"], value = "https://staging.cms.armada.nu" }
    corepack                = { key = "ENABLE_EXPERIMENTAL_COREPACK", target = ["production", "preview", "development"], value = "1" }
  }
}

resource "vercel_shared_environment_variable" "apps" {
  for_each    = local.shared_env
  team_id     = var.vercel_team_id
  key         = each.value.key
  value       = each.value.value
  target      = each.value.target
  sensitive   = false
  project_ids = [for project in vercel_project.apps : project.id]

  lifecycle {
    prevent_destroy = true
  }
}
