# Preserve the existing Vercel variable IDs when Terraform takes over their values.

moved {
  from = vercel_project_environment_variable.apps["photos_captcha_preview"]
  to   = vercel_project_environment_variable.app_config["photos_captcha_preview"]
}

moved {
  from = vercel_project_environment_variable.apps["photos_captcha_production"]
  to   = vercel_project_environment_variable.app_config["photos_captcha_production"]
}

moved {
  from = vercel_project_environment_variable.apps["web_eventro_recruitment_email_campaign_id_preview_development"]
  to   = vercel_project_environment_variable.app_config["web_eventro_recruitment_email_campaign_id_preview_development"]
}

moved {
  from = vercel_project_environment_variable.apps["web_eventro_recruitment_email_campaign_id_production"]
  to   = vercel_project_environment_variable.app_config["web_eventro_recruitment_email_campaign_id_production"]
}

moved {
  from = vercel_project_environment_variable.apps["web_eventro_recruitment_email_campaign_id_staging_branch"]
  to   = vercel_project_environment_variable.app_config["web_eventro_recruitment_email_campaign_id_staging_branch"]
}

moved {
  from = vercel_project_environment_variable.apps["web_next_public_recaptcha_site_key_preview"]
  to   = vercel_project_environment_variable.app_config["web_next_public_recaptcha_site_key_preview"]
}

moved {
  from = vercel_project_environment_variable.apps["web_next_public_recaptcha_site_key_production"]
  to   = vercel_project_environment_variable.app_config["web_next_public_recaptcha_site_key_production"]
}

moved {
  from = vercel_project_environment_variable.apps["web_recaptcha_project_id_production"]
  to   = vercel_project_environment_variable.app_config["web_recaptcha_project_id_production"]
}
