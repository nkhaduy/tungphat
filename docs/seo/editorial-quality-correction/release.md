# Production release verification

**Original deployment:** 2026-12-03 09:17 UTC (PR #53)

**Latest release verification:** 2026-12-03 10:26 UTC (PR #54)

**Status:** Deployed and verified for the editorial correction and mobile table cue

## Release record

- **Merged PR:** [#53](https://github.com/nkhaduy/tungphat/pull/53)
- **Reviewed head:** `386194e23b55f600fc68d72ed1b5b6d52fa18fee`
- **Merge commit deployed:** `5f7bb823f2a84128d90e01f3500cd4bc23225f15`
- **Production:** [gotungphat.com](https://gotungphat.com/)
- **Static Worker:** `tungphat-static-assets`
- **Worker version after PR #53:** `13c5a4a2-8844-41fb-8a98-d907aab802ba` at 100% traffic
- **Rollback target recorded before PR #53 deploy:** `bd22a021-f194-426b-8e51-0b0c6e4313ab` at 100% traffic, previously serving commit `9a8e9d7b3f74606b3182e6643d24f0796fa934b5`
- **Deploy path:** `npm run deploy:site` from a deployment worktree synchronized to the exact merge commit. This deploys the static website Worker only; CMS, Payload, D1, R2, supplier sync and inventory were not deployed or mutated.

The required GitHub checks `verify` and `e2e` passed on the PR head. Local verification also passed: `npm run verify` and `npm run test:e2e` (118/118 browser tests). Static verification built 3,661 pages, found exact sitemap parity for 2,724 URLs, and reported no internal-link, canonical, metadata or schema errors.

## Follow-up release: mobile table cue

- **Merged PR:** [#54](https://github.com/nkhaduy/tungphat/pull/54)
- **Reviewed head:** `fa1bc7091c456104d922235db5e9279a839c9e75`
- **Merge commit deployed:** `9570a18fb2b6bb35b50dd279b1095f9d9b3d28ad`
- **Deployment time:** 2026-12-03 10:17:55 UTC
- **Worker version:** `a01040b9-a13c-4849-9091-9c859cc4652d` at 100% traffic
- **Rollback target:** `13c5a4a2-8844-41fb-8a98-d907aab802ba` at 100% traffic immediately before this deployment
- **Release command:** `npm run deploy:site` from a worktree at the exact merge commit. The CMS verification inside `npm run verify` ended with `wrangler deploy --dry-run`; only the static website Worker was deployed.
- **GitHub checks:** `verify` and `e2e` passed for the exact PR head. The deployment gate also passed: 804 unit tests, 314 supplier tests, 28 local CMS integration tests, static build, internal-link validation and sitemap parity.

The build rechecked 3,650 HTML pages and 2,724 indexable URLs: zero invalid canonicals, duplicate titles or descriptions, broken internal links, schema errors, orphan pages, thin indexable pages or sitemap errors. The internal-link validator scanned 3,652 HTML files and 298,597 links with zero redirecting internal links or HTTP 4xx/5xx targets.

### Post-deployment browser check

The CNC file-preparation and MDF comparison articles were opened on production at 1440px desktop and 390px mobile:

- Both routes returned 200 with one H1, the expected canonical, no broken images, no browser console errors and no page errors.
- At 390px, both tables have a 364px scroll area and 544px of table content. Horizontal scrolling reaches the final column, the new “Vuốt ngang để xem toàn bộ bảng” hint is visible, and the document width remains 390px.
- At 1440px, both tables fit their 818px article column and the mobile hint is hidden.
- The production catalogue search for `MS465SC04` returns the An Cường result and its canonical detail route. The gỗ ghép page still exposes Zalo and telephone contact links.
- The sitemap and robots file returned 200. The static article route still redirects HTTP to HTTPS with 308; the legacy `mdftungphat.com` and `www.gotungphat.com` hosts still redirect to the canonical HTTPS route. HSTS and CSP remain present.

The mobile cue is a shared article-layout improvement. PR #54 changes no editorial copy, metadata, image assets, product data or CMS content.

## Production verification

### Full sitemap and SEO crawl

The production crawl at `https://gotungphat.com` checked all 2,724 sitemap URLs and their discovered off-sitemap internal links:

- 2,724/2,724 sitemap pages returned HTTP 200 and were readable as HTML.
- Zero canonical errors, duplicate titles, duplicate descriptions, broken internal links, redirecting internal links, orphan pages, thin indexable pages or structured-data errors.
- Structured data was present on all 2,724 pages.
- `/sitemap.xml` returned 200, listed 2,724 URLs and matched the canonical host and trailing-slash rules; `/robots.txt` returned 200 and declared that sitemap.
- `knowledge.json`, `llms.txt`, `material-reference.csv` and `cnc-preflight-checklist.csv` returned 200 with the expected content types.
- Googlebot, Googlebot Smartphone, Bingbot, OAI-SearchBot, ChatGPT-User, GPTBot and PerplexityBot simulations all received readable, indexable 200 responses.
- CSP, HSTS, `X-Content-Type-Options`, `Referrer-Policy` and `Permissions-Policy` were present.

The repository's strict production audit exited nonzero only for the optional IndexNow check: `/indexnow-key.txt` returns 404. The repository documents IndexNow as optional and skips key generation when `INDEXNOW_KEY` is not configured; no key or indexing submission was added for this release. This does not affect robots, sitemap, canonicals or the verified page crawl, but remains an unconfigured optional integration.

### Focused live browser sweep

All 18 representative routes returned HTTP 200 with one H1, the expected canonical, and the expected index/noindex directive. The sweep covered the homepage, article list and all three rewritten articles; gỗ ghép, gỗ ghép cao su and tràm, MDF, MDF chống ẩm, Acrylic and CNC pages; catalogue page 1 and page 2; supplier catalogue pages; material-code listings and a material-code detail route.

All scanned article and gỗ ghép images loaded. The browser reported no broken same-origin requests or console errors. The exact material-code search for `MS465SC04` returned the expected An Cường result and opened its canonical detail route. Zalo and telephone anchors were present on the gỗ ghép page. The sweep also checked catalogue pagination, supplier filters, search, robots and sitemap.

The alias `/ma-mau-melamine/ba-thanh/` correctly canonicalizes to `/catalogue/ba-thanh/melamine/`; this is the intended route alias, not a canonical failure.

### Redirects and domains

The article route `/bai-viet/go-ghep-la-gi/` was checked across the canonical and legacy hosts:

- `http://gotungphat.com/...` → 308 to the HTTPS canonical route.
- `https://www.gotungphat.com/...` and `http://www.gotungphat.com/...` → 301 to the HTTPS canonical route.
- `https://mdftungphat.com/...` and `https://www.mdftungphat.com/...` → 301 to the HTTPS `gotungphat.com` route.
- `http://mdftungphat.com/...` → 308 to HTTPS, then 301 to the canonical domain.

The static article route itself returned 200 over HTTPS. HSTS and CSP were present on its response.

## Screenshots

The before screenshots show production before the editorial correction. The after screenshots show production after PR #53; the CNC and MDF article captures were refreshed after PR #54 on 2026-12-03 at 1440px desktop and 390px mobile widths.

| Page | Before production | After production desktop | After production mobile |
| --- | --- | --- | --- |
| Gỗ ghép article | [Desktop](evidence/before/go-ghep-production-desktop-1440.png) · [Mobile](evidence/before/go-ghep-production-mobile-390.png) | [1440px](evidence/production-after/go-ghep-article-desktop-full-1440.png) | [390px](evidence/production-after/go-ghep-article-mobile-full-390.png) |
| CNC file-preparation article | — | [1440px](evidence/production-after/cnc-article-desktop-full-1440.png) | [390px](evidence/production-after/cnc-article-mobile-full-390.png) |
| MDF article | — | [1440px](evidence/production-after/mdf-article-desktop-full-1440.png) | [390px](evidence/production-after/mdf-article-mobile-full-390.png) |
| Gỗ ghép landing page | — | [1440px](evidence/production-after/go-ghep-landing-desktop-full-1440.png) | [390px](evidence/production-after/go-ghep-landing-mobile-full-390.png) |

## Editorial result and remaining coverage

The gỗ ghép article now uses a clear topic-led H1, a navigable contents list, full explanatory sections, a readable article column, and three in-context photographs with concise captions. Its typography, heading scale, paragraph spacing, image placement and mobile reading layout were checked against direct ACC Panel and An Cường browser captures. The result follows ACC Panel's explanatory flow and has a restrained corporate reading layout; An Cường still provides a denser gallery. The comparison is documented in [competitor-benchmark.md](competitor-benchmark.md).

Three newly sourced photographs were added: two Pexels images (CNC router and stacked sawn timber), whose license permits commercial use without attribution, and one Wikimedia finger-joint close-up under CC BY-SA 4.0 with the required public credit and share-alike notice. The existing rubberwood panel photo is backed by user-confirmed commercial permission. Source URLs, license terms, transformations and use locations are in the [internal image manifest](image-asset-manifest.csv). No AI image was generated or used for this correction; the reviewed article and service components contain no AI-labeled image assets.

The edited article and page sources cover gỗ ghép thanh, CNC file preparation, MDF thường/MDF chống ẩm, the gỗ ghép landing page, Acrylic, MDF, gỗ ghép cao su and tràm, CNC service copy, homepage CNC copy, and shared material-content templates. The writing and SEO skills were updated with the new editorial rules.

Remaining editorial and image coverage gaps:

- The gỗ ghép article has three photographs. We did not find verified, commercially reusable photographs that clearly show a gỗ ghép production line, separate tràm and thông panels, formal surface grades, or identifiable furniture construction from this material. Generic imagery was not substituted for those subjects.
- The CNC file-preparation article has a real CNC-router photograph, but no licensed CAD/CAM drawing or toolpath illustration was added. The old hand-drawn SVG diagrams were removed.
- The shared material templates and priority pages were corrected; this release does not claim a page-by-page human copy edit of every supplier catalogue record, every CMS-managed record, or every legacy page on the site.
- The production crawl verifies technical SEO across all 2,724 indexed routes; technical coverage is not a substitute for an editorial review of every page.

There are no unresolved blockers in the requested deployed routes, SEO foundation or redirect behavior. The optional IndexNow key remains unconfigured as noted above.
