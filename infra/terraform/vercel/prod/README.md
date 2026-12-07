# armada.nu Terraform — Vercel

This root manages the Web, Photos and Order Vercel projects, their environment-variable definitions, non-sensitive values and domain assignments. Deployments are handled by Vercel's GitHub integration. Sensitive values, automation bypass tokens, GitHub secrets, DNS and domain registration are managed separately.

## Projects and domains

| Project         | Root Directory | Production         | Staging branch domain      |
| --------------- | -------------- | ------------------ | -------------------------- |
| `armada-nu`     | `apps/web`     | `armada.nu`        | `staging.armada.nu`        |
| `armada-photos` | `apps/photos`  | `photos.armada.nu` | `staging.photos.armada.nu` |
| `armada-order`  | `apps/order`   | `order.armada.nu`  | `staging.order.armada.nu`  |

All projects use Next.js, Node 24, `main` as the production branch, Stockholm (`arn1`) for functions and Skip unaffected projects. Workspace source files outside each Root Directory must be included. Each app's `vercel.json` selects its own `pnpm build`.

`domains.tf` manages ten assignments: the production, staging and generated vercel.app domain for each project, plus `www.armada.nu`. Web's www and all projects' generated domains redirect permanently to their production domains; staging assignments select the `staging` branch.

Standard Protection (`standard_protection_new`) makes only production custom domains public. Staging, preview and generated deployment URLs require Vercel Authentication unless an explicit bypass or exception applies. Automation bypass tokens are managed directly in Vercel; the CMS's `VERCEL_AUTOMATION_BYPASS_SECRET` must match the Web project's token.

## Files and state

| File                  | Purpose                                            |
| --------------------- | -------------------------------------------------- |
| `versions.tf`         | Terraform and Vercel provider requirements         |
| `.terraform.lock.hcl` | Selected provider versions                         |
| `variables.tf`        | Configurable inputs                                |
| `projects.tf`         | The three `vercel_project.apps` resources          |
| `env_vars.tf`         | Project-specific and shared environment variables  |
| `domains.tf`          | Domain assignments and routing data sources        |
| `outputs.tf`          | Project identifiers and public DNS recommendations |
| `prod.auto.tfvars`    | Non-secret defaults                                |
| `backend.tf.example`  | HCP Terraform backend template                     |

The HCP workspace is `THS-Armada/armadanu-vercel-prod`. It requires a sensitive `VERCEL_API_TOKEN` environment variable. The provider uses v5; the exact selected version is pinned in `.terraform.lock.hcl`.

## Environment variables

Terraform manages non-sensitive values in `local.app_env_config`, `local.shared_env` and the Web CMS preview resources. This includes reCAPTCHA site keys, the reCAPTCHA project ID, Eventro campaign IDs, CMS origins and Corepack. The default Eventro campaign ID is intentionally empty in Preview and Development. The `staging` branch has its own ID.

| Scope                    | `NEXT_PUBLIC_API_URL`           |
| ------------------------ | ------------------------------- |
| All production projects  | `https://cms.armada.nu`         |
| Web `staging` preview    | `https://staging.cms.armada.nu` |
| Other Web previews       | `https://cms.armada.nu`         |
| Photos and Order preview | `https://staging.cms.armada.nu` |
| All development targets  | `https://staging.cms.armada.nu` |

Project-level variables take precedence over shared values, and branch-specific preview variables take precedence over the preview default. The shared `ENABLE_EXPERIMENTAL_COREPACK` value is `1` in all three environments. Vercel applies environment changes to new deployments.

Credential values stay in Vercel. `local.app_env_dashboard` uses an empty placeholder with `ignore_changes = [value]` to preserve existing values during updates. Set the value in Vercel when a credential variable is created or recreated. This also applies to the Development `FLAGS_SECRET` and to Maps Embed keys, which the owning GCP workspaces classify as sensitive.

Use a Terraform `moved` block to preserve the Vercel variable ID when moving an existing definition between resources. Import any existing Vercel variable that Terraform does not yet track into the appropriate resource. Register application variables in the owning app's `src/env.ts` as needed.

## DNS output and apply order

`vercel_domain_config` retrieves routing recommendations for seven custom domains. `vercel_dns_records` exports stable RRset keys, fully qualified names, TTLs and A/CNAME values to `THS-Armada/armadanu-gcp-dns-prod` through `tfe_outputs`. Generated vercel.app domains do not belong in Cloud DNS.

Apply this workspace before planning/applying DNS. The DNS workspace requires output-read access and tfe provider credentials. DNS reads public outputs, not the complete Vercel state; it needs no Vercel API credential. Review every recommended IPv4 and CNAME change. Domain assignments do not wait for DNS readiness, avoiding a circular dependency.

## Validation and changes

Run `terraform fmt -check`, `terraform validate` and a reviewed HCP plan. Review project replacements, environment definitions and protection settings before approving an apply. Verify DNS/TLS, production responses and staging authentication after domain or protection changes. Do not apply changes directly in Vercel that conflict with Terraform-managed settings.
