# Release Readiness

## Status

**READY FOR MERGE — REQUIRED APPROVAL PENDING.** Release is authorized; local gates and PR CI pass. Merge, deployment, and production acceptance remain pending.
**DEPLOYED & VERIFIED:** No.
**PR:** [#44](https://github.com/nkhaduy/tungphat/pull/44), open against `main`.
**Production behavior:** unchanged by this work.

The current release request explicitly authorizes this scoped SEO, AEO, GEO, catalogue, media-reference, analytics-taxonomy, and current-host HTTPS release workflow. The implementation is on `codex/seo-entity-analytics-quality`, based on `7b9817423877356be160efd5a290bee3d540ced0`. No branch protection, approval, or deployment path has been bypassed.

## Gates completed

- `npm run verify` — exit 0 on 2026-12-02: lint, typecheck, 774 application tests, 314 supplier tests, CMS lint/typecheck/28 integration tests/build/production dry-run, static export, catalogue and structured-data audits, internal links, sitemap parity, and `git diff --check`.
- `npm run test:e2e` — exit 0 on 2026-12-02, 111/111 browser tests.
- GitHub Actions run [46794914081](https://github.com/nkhaduy/tungphat/actions/runs/46794914081) — `verify` passed and `e2e` passed. Repository branch protection requires one approving review; none is recorded yet.
- Static export generated 3,661 routes; the HTML SEO audit checked 3,650 pages. Catalogue output audit: 2,930 routes, 2,621 indexable, and 309 noindex. No material data was changed to reconcile the count.
- Exact sitemap URL set parity — 2,724/2,724; identical sorted-set SHA-256; no additions/removals/duplicates.
- Catalogue pagination graph and heading checks — all 2,724 sitemap routes reachable; page 61 depth 3; H1→H2→H3 across all 60 pagination routes.
- Worker HTTPS normalization test — 12/12 passed, including an encoded path and encoded query preservation.
- Independent code/artifact review — no blocking defect found; exact count reconciliation and audit finding-ID cross-check documented.
- Local screenshot/browser checks — no document overflow on changed routes; existing corporate design retained.

## Production state and release verification

Read-only Cloudflare deployment history and live probes reconfirmed on 2026-12-02 that production Worker `tungphat-static-assets` serves `gotungphat.com` at 100% traffic: version `4f5e0313-23b4-4e03-9242-04312bd7a2c2`, deployment `ca2069ae-b718-4a2e-afff-4b5a51937700`, source `7b9817423877356be160efd5a290bee3d540ced0`. `https://gotungphat.com/` is 200; `http://gotungphat.com/` still returns 200 before release. `https://mdftungphat.com/` redirects to `https://gotungphat.com/`. This deployment/version is the verified pre-release rollback target. The candidate Worker test passes, but HTTP normalization remains unverified in production until deployment.

The repository CI runs on pull requests and pushes to `main`; it does not deploy. Once one independent approving review is recorded, merge PR #44 without bypassing the repository rules. After merge, the established `npm run deploy:site` command will run the required verification and deploy only Worker `tungphat-static-assets`. Do not issue a second deployment if the deployment state shows the merge SHA has already been deployed. Then verify the actual source/version and run the live redirect matrix, including encoded path/query preservation, final destinations and canonicals. Recheck the sitemap, 60 catalogue pagination routes, changed pages, mobile/desktop layouts, and selected production screenshots on the current host; also verify legacy-host behavior.

## Rollback target

If a critical production regression needs rollback, first reconfirm the current active deployment/version, then use the approved Cloudflare rollback procedure to return to the verified pre-release source `7b9817423877356be160efd5a290bee3d540ced0` and Worker version `4f5e0313-23b4-4e03-9242-04312bd7a2c2`. No deployment or rollback has occurred yet.
