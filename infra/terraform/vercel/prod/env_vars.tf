# Each resource tracks one Vercel environment variable.
# Import blocks bring existing variables under Terraform management.
# Import ID format: {team_id}/{project_id}/{env_var_id}
#
# Except for the public Web preview CMS URLs below, values are set and rotated
# directly in the Vercel dashboard (or via the Vercel CLI). The `value = ""`
# placeholder satisfies the provider schema, and `lifecycle { ignore_changes =
# [value] }` preserves values set in Vercel during updates. New or recreated
# variables start empty and must be configured in Vercel before deployment.
#
# Terraform DOES enforce: key name, target environments, branch scope, and
# sensitive flag.
# Any drift on those attributes will appear in `terraform plan`.

locals {
  app_env = {
    web_maps_embed_production                                     = { app = "web", key = "NEXT_PUBLIC_GOOGLE_MAPS_EMBED_API_KEY", target = ["production"], sensitive = false }
    web_maps_embed_preview                                        = { app = "web", key = "NEXT_PUBLIC_GOOGLE_MAPS_EMBED_API_KEY", target = ["preview"], sensitive = false }
    web_maps_embed_development                                    = { app = "web", key = "NEXT_PUBLIC_GOOGLE_MAPS_EMBED_API_KEY", target = ["development"], sensitive = false }
    web_next_public_recaptcha_site_key_production                 = { app = "web", key = "NEXT_PUBLIC_RECAPTCHA_SITE_KEY", target = ["production"], sensitive = false }
    web_next_public_recaptcha_site_key_preview                    = { app = "web", key = "NEXT_PUBLIC_RECAPTCHA_SITE_KEY", target = ["preview"], sensitive = false }
    web_slack_sales_hook_url_production                           = { app = "web", key = "SLACK_SALES_HOOK_URL", target = ["production"], sensitive = true }
    web_slack_sales_hook_url_preview_development                  = { app = "web", key = "SLACK_SALES_HOOK_URL", target = ["preview"], sensitive = true }
    web_flags_secret                                              = { app = "web", key = "FLAGS_SECRET", target = ["production", "preview"], sensitive = true }
    web_flags_secret_development                                  = { app = "web", key = "FLAGS_SECRET", target = ["development"], sensitive = false }
    web_recaptcha_project_id_production                           = { app = "web", key = "RECAPTCHA_PROJECT_ID", target = ["production", "preview"], sensitive = false }
    web_recaptcha_secret_key_production                           = { app = "web", key = "RECAPTCHA_SECRET_KEY", target = ["production"], sensitive = true }
    web_recaptcha_secret_key_preview                              = { app = "web", key = "RECAPTCHA_SECRET_KEY", target = ["preview"], sensitive = true }
    web_eventro_recruitment_email_campaign_id_production          = { app = "web", key = "NEXT_PUBLIC_EVENTRO_RECRUITMENT_EMAIL_CAMPAIGN_ID", target = ["production"], sensitive = false }
    web_eventro_recruitment_email_campaign_id_staging_branch      = { app = "web", key = "NEXT_PUBLIC_EVENTRO_RECRUITMENT_EMAIL_CAMPAIGN_ID", target = ["preview"], sensitive = false, git_branch = "staging" }
    web_eventro_recruitment_email_campaign_id_preview_development = { app = "web", key = "NEXT_PUBLIC_EVENTRO_RECRUITMENT_EMAIL_CAMPAIGN_ID", target = ["preview", "development"], sensitive = false }
    web_revalidation_secret                                       = { app = "web", key = "REVALIDATION_SECRET", target = ["production", "preview"], sensitive = true }
    photos_captcha_production                                     = { app = "photos", key = "NEXT_PUBLIC_RECAPTCHA_SITE_KEY", target = ["production"], sensitive = false }
    photos_captcha_preview                                        = { app = "photos", key = "NEXT_PUBLIC_RECAPTCHA_SITE_KEY", target = ["preview"], sensitive = false }
    order_submission_production                                   = { app = "order", key = "LOUNGE_ORDER_SUBMISSION_SECRET", target = ["production"], sensitive = true }
    order_submission_preview                                      = { app = "order", key = "LOUNGE_ORDER_TEST_SUBMISSION_SECRET", target = ["preview"], sensitive = true }
  }
}

resource "vercel_project_environment_variable" "apps" {
  for_each   = local.app_env
  project_id = vercel_project.apps[each.value.app].id
  team_id    = var.vercel_team_id
  key        = each.value.key
  value      = "" # Managed in Vercel dashboard.
  target     = each.value.target
  sensitive  = each.value.sensitive
  git_branch = try(each.value.git_branch, null)

  lifecycle {
    ignore_changes = [value]
  }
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
    api_production          = { key = "NEXT_PUBLIC_API_URL", target = ["production"], sensitive = false }
    api_preview_development = { key = "NEXT_PUBLIC_API_URL", target = ["preview", "development"], sensitive = false }
    corepack                = { key = "ENABLE_EXPERIMENTAL_COREPACK", target = ["production", "preview", "development"], sensitive = false }
  }
}

resource "vercel_shared_environment_variable" "apps" {
  for_each    = local.shared_env
  team_id     = var.vercel_team_id
  key         = each.value.key
  value       = "" # Set in Vercel after creation; import existing variables.
  target      = each.value.target
  sensitive   = each.value.sensitive
  project_ids = [for project in vercel_project.apps : project.id]

  lifecycle {
    ignore_changes  = [value]
    prevent_destroy = true
  }
}
