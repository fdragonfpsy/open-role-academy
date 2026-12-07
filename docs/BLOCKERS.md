# Blockers

Open items that could not be solved autonomously. Newest first.

- 2026-12-07 — GitHub Actions did not start on PR #157 (quality agent): CI run 47900472083 and Automerge run 47900347445 ended as `startup_failure` with no jobs (19:23–19:25 UTC), and the CI run could not be re-run. The push at 19:29 UTC created no run at all (checked until 20:13 UTC). The workflow files are unchanged since they last succeeded the same day, and all local checks pass. If this repeats, the owner can read the error message at the top of the run page (github.com/fdragonfpsy/open-role-academy/actions) and check Settings → Actions.
- 2026-11-12 — (owner) Accounts: the Supabase project exists (EU, auto-RLS on, site URL and redirect URLs set; config in `src/config/supabase.ts`). Still open: (1) email sending for confirmation/reset — owner registers a free domain (DigitalPlat FreeDomain, e.g. `*.dpdns.org`, nameservers on Cloudflare) and a free email sender without credit card (Brevo or Resend); (2) applying SQL migrations — connect the GitHub repo in the Supabase project (GitHub integration) so `supabase/migrations` deploy on merge. Until then keep `accountsEnabled: false`. **2026-11-12 update: resolved without a domain — email via Brevo SMTP (owner-managed). Remaining owner step: apply SQL migrations (Supabase SQL editor or GitHub integration).**


## Resolved
- 2026-12-04 — Quality agent could not read web pages in scheduled runs (PR #146). Cause: WebFetch refuses URLs that did not come from a WebSearch or a fetched page in the same run (`PROVENANCE_REQUIRED`); the tasks already use automatic approval. Fix: search first, then fetch the returned URL (`docs/SOURCES.md` §0, CLAUDE.md §10.9, all agent prompts). No owner action needed. Optional later: add research domains to the shell's network allowlist for scripted checks. Row 1 of `docs/QUALITY.md` stays `open` and is finished by the next run.
- 2026-11-12 — `frameworkRefs` re-mapped to DigComp 3.0 names (4 core competencies); CLAUDE.md §4.4 now requires DigComp 3.0.
- 2026-11-11 — Previous run could not push (GitHub write access missing). Resolved: write access now works; Phase 0 rebuilt from scratch.
