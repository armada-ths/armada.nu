---
description: "Use when working with Terraform files for armada.nu. Covers the separate Vercel and authoritative Cloud DNS roots, HCP Terraform workflow, and safety boundaries."
applyTo: "infra/terraform/**"
---

# Terraform — armada.nu infrastructure

Reference: [`infra/terraform/README.md`](../../infra/terraform/README.md)

## Root layout

| Root            | HCP workspace           | Responsibility                                               |
| --------------- | ----------------------- | ------------------------------------------------------------ |
| `vercel/prod/`  | `armadanu-vercel-prod`  | Vercel project settings and environment-variable definitions |
| `gcp/dns-prod/` | `armadanu-gcp-dns-prod` | Public authoritative DNS for `armada.nu`                     |

Keep these as separate roots and states. DNS is organization-wide infrastructure
and must never be added to the Vercel state.

## Vercel root

- Vercel project settings (`projects.tf`): framework, Node version, Git repository, serverless region, skew protection
- Shared API/Corepack and application-specific environment-variable definitions (`env_vars.tf`)
- All three projects' production, staging and default vercel.app domain assignments (`domains.tf`); preserve branch/redirect settings.

It does **not** manage deployments — those are triggered by the Vercel GitHub integration on every push to `main`.
It does not manage DNS, domain registration, GitHub secrets, Vercel-managed system variables, or sensitive environment-variable values.

## Cloud DNS root

The DNS root manages the Google Cloud DNS API, one public managed zone, and its
explicit RRsets. Websupport remains the registrar, so NS and DS updates are
manual, gated operations. Never manage or import provider-generated SOA, NS, or
DNSSEC records.

- Google Cloud DNS is authoritative for `armada.nu`; Websupport delegates the
  four `ns-cloud-d*.googledomains.com` name servers.
- Keep DNSSEC `on`. The matching KSK DS record is maintained manually at
  Websupport and must remain synchronized with Google Cloud DNS.
- Add or change application and email records only in `local.dns_records`, with
  one entry per `(name, type)` RRset and all values grouped in that entry.
- Vercel routing records are merged from `vercel_dns_records` in the Vercel workspace through `tfe_outputs`; do not duplicate their A/CNAME targets. Apply Vercel first, then DNS, with output-read access granted in HCP Terraform. Domain registration and non-Vercel records remain independent.
- Verify every DNS change directly against all four authoritative name servers
  and through multiple validating public resolvers after apply.
- Never change delegation while a DS record for a different provider or key is
  published at `.nu`; remove the DS first and wait out its TTL.
- Do not remove `prevent_destroy` from the managed zone.

## HCP Terraform — prefer remote plans

All applies run in their root-specific HCP Terraform workspace in organization
`THS-Armada`. Queue plans remotely and keep auto-apply disabled for the DNS
workspace. Local `terraform plan` for the Vercel root requires
`VERCEL_API_TOKEN`; the DNS root uses HCP dynamic GCP credentials.

Use `terraform validate` and `terraform fmt` for local validation. Imports write state and must target an explicitly identified existing resource; applies require a reviewed plan.

## Vercel environment variable ownership

- Manage non-sensitive project values in `local.app_env_config` and shared values in `local.shared_env`. Terraform enforces these values along with their targets and branch scopes.
- Keep credentials in `local.app_env_dashboard` with `value = ""` and `ignore_changes = [value]`. This includes the Development `FLAGS_SECRET` and Maps Embed keys, which their owning GCP workspaces classify as sensitive. Vercel's `sensitive` setting controls how the value is stored there.
- Configure required dashboard-managed values in Vercel after creating or recreating a variable. Never commit or log credential values.
- Use a `moved` block when moving an existing variable between Terraform resources. For a variable that exists in Vercel and is unmanaged, import its ID into the owning resource.
- Register app variables in the owning app's `src/env.ts` where needed. Vercel applies environment changes to new deployments.

## Vercel workspace setup (first-time / CI)

`backend.tf` is gitignored. Copy `backend.tf.example` → `backend.tf` and run `terraform init`. The workspace requires one sensitive env var in HCP Terraform: `VERCEL_API_TOKEN`.
