# Release and rollback

## Release record

- Record prepared: 2026-12-02 (Asia/Ho_Chi_Minh).
- Branch: `codex/editorial-content-visual-overhaul`
- Worktree: `/Users/khaduy/.codex/worktrees/tungphat-editorial-overhaul/tungphat`
- Production target: Cloudflare Worker `tungphat-static-assets`; legacy `mdftungphat.com` redirects to `gotungphat.com`.
- Active version before this release: `4f5e0313-23b4-4e03-9242-04312bd7a2c2` at 100% traffic, deployed from `main` commit `7b9817423877356be160efd5a290bee3d540ced0` (confirmed with `wrangler deployments list --name tungphat-static-assets`).
- Required gate: `npm run verify` before `npm run deploy:site`; the latter runs verification again before deploying the static Worker.
- Release state: implementation and local QA complete; protected PR review/CI and merge pending.
- Commit SHA / PR / CI / production Worker version: pending.
- Live verification: pending for homepage, article index, three articles, Acrylic page, sitemap and legacy-domain redirect.

## Rollback procedure

If a production regression is observed, use Worker version history to create a 100%-traffic deployment from the immediately previous known-good `tungphat-static-assets` version (`4f5e0313-23b4-4e03-9242-04312bd7a2c2`). Cloudflare documents that rollback creates a new deployment; retain the previous version's static assets because pages can request assets from more than one deployment during version skew ([rollback guidance](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/)). Do not alter DNS, CMS Worker, Payload Pages, production D1 or R2. Re-run live checks for the homepage, article routes, sitemap and legacy redirect after rollback. Record the actual previous production version and rollback result here before closing the release.

No bypass of required branch protection, CI or production review is authorized. If the protected release path blocks merge/deploy, record the exact required action and stop at that boundary.
