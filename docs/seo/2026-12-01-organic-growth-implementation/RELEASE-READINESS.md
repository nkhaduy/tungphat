# Release Readiness

## Status

**DEPLOYED & VERIFIED:** The SEO/catalogue work and the related editorial production release were merged through the normal protected workflow and deployed to the static website Worker on 2026-12-02. The earlier pending-release status on this page is superseded by the record below and by [`../editorial-content-visual-overhaul/release.md`](../editorial-content-visual-overhaul/release.md).

The protected PR chain is [#44](https://github.com/nkhaduy/tungphat/pull/44) (merge `b4e901d8ce44ec788f0e42910b64a8cc046de74b`), [#45](https://github.com/nkhaduy/tungphat/pull/45) (merge `1186946fbe15d773686678cb4432c6fb93730075`), [#46](https://github.com/nkhaduy/tungphat/pull/46) (merge `15ef1d82bd50048642667bffbb49e09a52c7cd01`), and [#47](https://github.com/nkhaduy/tungphat/pull/47) (merge/deployed source `21d90552d26268b9e13d3b7479cad3a5d28ae8ec`). Branch protection settings were not changed or bypassed.

## CI and deployment

- PR #45's exact head passed `verify` and `e2e` in [GitHub Actions run 46824434954](https://github.com/nkhaduy/tungphat/actions/runs/46824434954). PR #46 passed both in [run 46831338705](https://github.com/nkhaduy/tungphat/actions/runs/46831338705); PR #47 passed both in [run 46834628302](https://github.com/nkhaduy/tungphat/actions/runs/46834628302).
- Final `npm run verify` passed before `npm run deploy:site`; the deployment script also ran its verification gate. That pass covered 799 application tests, 314 supplier tests, 28 CMS integration tests, static export, 3,650 HTML audits, exact sitemap parity for 2,724 URLs, and 298,644 internal links with no failures.
- The deployment updated only Cloudflare Worker `tungphat-static-assets`; CMS Worker, Payload Pages, D1, R2, supplier synchronization and inventory were not deployed or written.

## Production state

- Active Worker version `39e354cc-6b9b-4495-bec0-5686d89e60a2`, deployment `5f3bc8ec-f8b2-445f-b949-c3302ac11ab7`, source commit `21d90552d26268b9e13d3b7479cad3a5d28ae8ec`, allocation **100%**.
- Rollback target captured before deployment: version `094096dd-6e2f-4be5-8a3e-f0d550c6b6cf`, deployment `f016b318-8ae4-49fc-b038-5325c86cc477`, source `15ef1d82bd50048642667bffbb49e09a52c7cd01`, then at 100%.
- Live Playwright checks covered 11 routes at desktop and mobile sizes with no HTTP/page/console errors, broken or incomplete images, or horizontal overflow. Sitemap/robots/canonical/schema checks and the current/legacy HTTP-to-HTTPS redirect matrix passed. The previously reported HTTP article-route blocker was fixed and confirmed in production.
- Production route evidence and screenshots are stored in [`../editorial-content-visual-overhaul/evidence/production/2026-12-02/`](../editorial-content-visual-overhaul/evidence/production/2026-12-02/).

## Rollback and follow-up

If a production regression requires rollback, reconfirm the active version and use Cloudflare version history to restore the recorded Worker target above at 100% traffic. Preserve versioned static assets during rollout. See the detailed procedure and the Cloudflare rollback documentation in [`../editorial-content-visual-overhaul/release.md`](../editorial-content-visual-overhaul/release.md).

The production release is complete; follow-up measurement remains open for a matched post-release Lighthouse lab run, field Core Web Vitals, Search Console/indexation, traffic and lead outcomes, the 1,917 unchecked image URLs, and individual editorial review of most catalogue and other page content. These are follow-up work, not blockers to the verified release.
