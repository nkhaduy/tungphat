# Release Readiness

## Status

**READY FOR RELEASE** for review in the local implementation branch.
**DEPLOYED & VERIFIED:** No.
**PR:** None; the branch has not been pushed.
**Production behavior:** unchanged by this work.

The earlier authorization to release PR #42 was specific to that release and does not authorize these SEO/Worker changes. The implementation is local on `codex/seo-entity-analytics-quality`, based on `7b9817423877356be160efd5a290bee3d540ced0`. No branch protection, approval, or deployment path was bypassed.

## Gates completed

- `npm run verify` — exit 0.
- `npm run test:e2e` — exit 0, 111/111 browser tests.
- Exact sitemap URL set parity — 2,724/2,724; identical sorted-set SHA-256; no additions/removals/duplicates.
- Catalogue pagination graph and heading checks — all 2,724 sitemap routes reachable; page 61 depth 3; H1→H2→H3 across all 60 pagination routes.
- Targeted mobile/desktop screenshots and browser checks — no document overflow on the changed routes; current design retained.
- Full diff and `git diff --check origin/main...HEAD` reviewed by an independent read-only reviewer; no actionable code defect found.

## Production state and release verification

Read-only deployment history identified current production Worker `tungphat-static-assets`, version `4f5e0313-23b4-4e03-9242-04312bd7a2c2`, deployment `ca2069ae-b718-4a2e-afff-4b5a51937700`, sourced from `7b9817423877356be160efd5a290bee3d540ced0`. The current live apex still returns HTTP 200 for `/` and catalogue routes over plain HTTP. The candidate Worker test passes, but the live redirect acceptance cannot be marked complete before an authorized release.

Before a future deploy, create a scoped PR and run the repository CI. After authorization, use the established Worker release pipeline once, then verify the actual deployed source/version and rerun the 32-request no-follow host/protocol/path matrix, including final destinations/canonicals and a query-string case. Recheck the current sitemap set, changed pages, and mobile screenshots at `https://gotungphat.com`.

## Rollback target

If a future authorized deployment needs rollback, return to the verified pre-change production source `7b9817423877356be160efd5a290bee3d540ced0` and Worker version `4f5e0313-23b4-4e03-9242-04312bd7a2c2` using the platform’s approved rollback procedure. No rollback was needed because no deployment occurred.
