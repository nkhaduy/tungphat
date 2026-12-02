# Release and rollback

## Release record

**Status: DEPLOYED & VERIFIED** — production was deployed and accepted on 2026-12-02 (Asia/Ho_Chi_Minh). The documentation PR that records this evidence does not change the deployed site.

- Production: [https://gotungphat.com](https://gotungphat.com)
- Static Worker: `tungphat-static-assets` on Cloudflare custom domain `gotungphat.com`.
- Deployed source commit: `21d90552d26268b9e13d3b7479cad3a5d28ae8ec` (PR #47 merge commit).
- Active Worker version: `39e354cc-6b9b-4495-bec0-5686d89e60a2`; deployment `5f3bc8ec-f8b2-445f-b949-c3302ac11ab7`; traffic allocation **100%**.
- Rollback target recorded immediately before deployment: Worker version `094096dd-6e2f-4be5-8a3e-f0d550c6b6cf`, deployment `f016b318-8ae4-49fc-b038-5325c86cc477`, source `15ef1d82bd50048642667bffbb49e09a52c7cd01`, then at 100% traffic.
- The release chain was merged through normal protected GitHub PR workflows, with no branch protection changes or bypasses:
  - [PR #44 — SEO, AEO & GEO: protect parity and catalogue discovery](https://github.com/nkhaduy/tungphat/pull/44), merge `b4e901d8ce44ec788f0e42910b64a8cc046de74b`.
  - [PR #45 — editorial overhaul](https://github.com/nkhaduy/tungphat/pull/45), head `aafedd1676b5abf53c2a4c7bd84c16e2de912649`, merge `1186946fbe15d773686678cb4432c6fb93730075`.
  - [PR #46 — Cloudflare Insights CSP policy](https://github.com/nkhaduy/tungphat/pull/46), merge `15ef1d82bd50048642667bffbb49e09a52c7cd01`.
  - [PR #47 — enforce static security headers over asset headers](https://github.com/nkhaduy/tungphat/pull/47), head `24062df51e52b52d9ffc5477d67813fa95d87a57`, merge/deployed source `21d90552d26268b9e13d3b7479cad3a5d28ae8ec`.

## Gates and protected merge

- `npm run verify` passed before deployment and was also run by `npm run deploy:site`: 799 application tests, 314 supplier tests, 28 CMS integration tests, lint/typecheck/build and CMS production dry-run, static export, catalogue and structured-data audits, sitemap parity, and internal-link validation. The dry-run did not deploy or write CMS data.
- PR #45's exact head passed required GitHub checks `verify` and `e2e` in [CI run 46824434954](https://github.com/nkhaduy/tungphat/actions/runs/46824434954). Follow-up PR #46 passed [run 46831338705](https://github.com/nkhaduy/tungphat/actions/runs/46831338705); PR #47 passed [run 46834628302](https://github.com/nkhaduy/tungphat/actions/runs/46834628302).
- At release time, `main` protection required strict `verify` and `e2e`, required conversation resolution, and enforced rules for administrators; required approval count was zero. Force-push and branch deletion remained disallowed. Settings were preserved.
- The established `npm run deploy:site` procedure deployed only the static website Worker. It did not deploy the CMS Worker or Payload Pages and did not write to D1 or R2, synchronize suppliers, or alter inventory.

## Production verification

The final browser evidence is in [`evidence/production/2026-12-02/`](evidence/production/2026-12-02/), with the machine-readable route results in `live-audit-summary.json`. A fresh Playwright session tested 11 routes at desktop and mobile viewports (22 route/viewport checks): homepage, article listing, all three rewritten articles, Acrylic, catalogue, catalogue search, catalogue pagination page 61, material code 0029, and contact.

- All 22 route/viewport checks returned HTTP 200. Browser audit reported zero console errors, page errors, bad responses, broken or incomplete desktop images, broken mobile images, and horizontal-overflow routes. The browser found 304 desktop images across the route set.
- The CNC, gỗ ghép, MDF, and Acrylic article diagrams and editorial photographs loaded with descriptive Vietnamese alternative text. Homepage inactive carousel slides are intentionally hidden from assistive technology; its active slide has descriptive text.
- Catalogue search for `0029` returned two matching products, and Enter opened the Thanh Thuỳ 0029 product detail. Catalogue pagination page 61 loaded. The site-wide export audit checked 298,644 internal links with zero failures.
- Contact and editorial pages expose working telephone, email, and Zalo link targets. External lead submission was not part of the audit.
- The live sitemap contained 2,724 unique URLs, including all three articles. Production robots directives allow crawling and point to that sitemap. Sampled page canonicals self-reference; sampled JSON-LD parsed without errors. The static export audit checked 3,650 HTML pages without schema errors.
- The HTTP-to-HTTPS blocker was resolved. HTTP requests for `gotungphat.com` routes (including static articles) redirect to the same HTTPS route and preserve path/query; the legacy HTTP `mdftungphat.com` routes reach the canonical HTTPS `gotungphat.com` host through redirects. HTTPS legacy-host requests also reach the canonical host. Encoded CNC path/query values were preserved in the redirect matrix.
- The Cloudflare Insights CSP issue was diagnosed as `_headers` taking precedence over Worker defaults. PR #47 updated both the static header policy and Worker precedence; fresh production responses include the Insights source in CSP, and the final browser run had no console errors.
- Before/after production captures at 1440×900 and 390×900 are saved for eight routes in [`evidence/production/2026-12-02/`](evidence/production/2026-12-02/). Baseline captures are in [`evidence/before/`](evidence/before/), and the observed comparison is in [`before-after.md`](before-after.md).

The browser navigated between routes quickly, which cancelled 39 in-flight analytics or React Server Component requests (`net::ERR_ABORTED`). They did not correspond to HTTP error responses, console errors, or page errors and are recorded as an automation artifact in the evidence JSON.

## Rollback procedure

If a critical production regression occurs, first confirm the active deployment and version, then use Cloudflare Worker version history to deploy the recorded rollback target at 100% traffic. The target at release time was version `094096dd-6e2f-4be5-8a3e-f0d550c6b6cf` / deployment `f016b318-8ae4-49fc-b038-5325c86cc477`. Cloudflare rollback creates a new deployment; retain the prior version's static assets during version skew ([Cloudflare rollback guidance](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/)). Re-run the production route, redirect, sitemap, and browser checks afterward. Do not alter DNS, the CMS Worker, Payload Pages, production D1, or R2 as part of this static-site rollback.

## Remaining measurement and coverage limits

- The three published knowledge articles received full individual editorial rewrites and production review. The route inventory covers 3,197 URLs (2,724 sitemap URLs plus 473 discovered internal destinations), but most catalogue and other page copy did not receive line-by-line editorial review.
- The separate legacy image URL audit still has 3 persistent HTTP 500 responses, 2 HTTP 404 responses, and 1,917 not checked. These were not browser failures for the delivered assets in the tested production route set; the queue needs a separate paced audit.
- Fourteen near-duplicate pairs remain candidates for future human intent review. The 60 catalogue pagination heading hierarchy signal was addressed in the shipped output; this does not amount to editorial review of every catalogue item.
- No post-release Lighthouse comparison, field Core Web Vitals, Search Console indexation, ranking, traffic, lead conversion, or AI citation outcome is claimed. Those require matched follow-up measurement.
