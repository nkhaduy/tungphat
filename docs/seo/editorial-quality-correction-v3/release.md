# Editorial quality correction V3 – release record

**Scope:** public static website only. No CMS, D1, R2, supplier synchronization, or inventory deployment is included.

## Change summary

- Restored the exact approved CNC homepage description in `#nang-luc-cnc` while retaining the section heading, carousel, responsive layout, and services link.
- Routed visible public quote CTAs to `/bao-gia/`. Kept Zalo, phone, and email destinations direct. Catalogue Zalo inquiry links continue to include the selected supplier/material code in their message.
- Rewrote three existing article bodies without changing their slugs or canonical paths: gỗ ghép thanh, chuẩn bị file CNC, and MDF thường/chống ẩm.
- Refined article reading typography and one-column layout while preserving mobile table scrolling.
- Updated the authoritative Vietnamese writing and SEO guidance with the benchmark hierarchy, natural heading/prose rules, long-form depth, image placement, licensing, and developer-metadata separation.
- Added seven verified real photographs; no AI-generated images were created or used. See [image asset manifest](image-asset-manifest.csv) and [benchmark report](benchmark-report.md).

## Pre-release verification

| Gate | Result |
|---|---|
| `npm run verify` | PASS after implementation; lint/typecheck, 161 unit files/804 tests, supplier validation, CMS integration/build checks, static build, asset validation, sitemap/canonical/internal-link audits passed. |
| `npm run test:e2e` | PASS, 121/121, including the homepage CNC copy, quote/direct-contact routing, article rendering, image loads, canonical/article schema, and mobile table cue. |
| Focused quote regression after adding the catalogue material listing route | PASS, 1/1. |
| `git diff --check` | PASS for PR #56 before merge. |
| Required GitHub checks | PASS: `verify` and `e2e` for PR #56 head `cddd9fbea781de8881cfdf8daabdeacf49248c3e` before squash merge. |
| Branch protection and mergeability | Required `verify` and `e2e`; strict up-to-date branch; zero required approvals; admin enforcement and conversation resolution enabled. PR #56 was CLEAN and merged through GitHub’s normal squash workflow without bypassing or changing protection. |

The detailed production build reports and content metrics are in [benchmark-report.md](benchmark-report.md). Candidate captures are in [`evidence/after-local`](evidence/after-local/); those are local build evidence. The original production captures are in [`evidence/before`](evidence/before/), and post-release production captures are in [`evidence/after`](evidence/after/).

## Production release

| Field | Result |
|---|---|
| PR | [#56 – Editorial quality correction V3](https://github.com/nkhaduy/tungphat/pull/56), merged |
| Merge commit SHA | `edcf4357c768d4492d9a6a79df2b4abb9ca819f2` |
| Static Worker/environment | `tungphat-static-assets`, production (`wrangler.static-production.jsonc`) |
| Deployment time | 2026-12-04 07:04:48 UTC |
| Active Worker version before deploy (rollback target) | `a01040b9-a13c-4849-9091-9c859cc4652d` |
| New Worker version | `cc927304-5825-475f-ab9b-c0e5a4fbbb3b` |
| Production traffic allocation | 100% on `cc927304-5825-475f-ab9b-c0e5a4fbbb3b`, confirmed by `wrangler deployments list` after deploy |
| Production screenshots | Full-page desktop/mobile captures for homepage, article listing, gỗ ghép, CNC, and MDF are in [`evidence/after`](evidence/after/). Captures scroll through pages to load lazy images before saving. |
| Live route/SEO/contact checks | PASS: 13 routes × desktop/mobile returned 200 with matching canonical URLs, no horizontal overflow, and zero console/page errors. Search for “BT 04” returned one match; page 2 and BT04 detail loaded; Zalo retained the material code and quote CTA went to `/bao-gia/`. |
| HTTP→HTTPS and legacy redirects | PASS: HTTP, `mdftungphat.com`, and `www.gotungphat.com` homepage and static article paths each redirected once to the HTTPS canonical URL, then returned 200. |
| Sitemap, robots, and article structured data | PASS: `robots.txt` and sitemap returned 200; all 2,724 unique sitemap URLs returned 200 without redirects or failures; Article JSON-LD and canonicals were present on all three rewritten articles. |
| Console, links, and images | PASS: zero browser console/page errors in the route matrix; all 13 article images decoded successfully; mobile table horizontal scroll and its cue remained present. Static internal link/asset audits also passed in `npm run verify`. |

Detailed machine-readable results are in [`production-verification.json`](evidence/after/production-verification.json) and [`sitemap-audit.json`](evidence/after/sitemap-audit.json). The production screenshots are direct review evidence; they are not local-build substitutes.

## Editorial comparison and remaining coverage gaps

- Production article text measured 2,881 words for gỗ ghép (14 H2/8 H3, seven images including lead), 1,940 for CNC (10 H2/1 H3, three images), and 1,660 for MDF (9 H2/no H3, three images). The earlier baseline counts and topic-by-topic comparison remain in [benchmark-report.md](benchmark-report.md).
- In the production screenshots, the gỗ ghép article has a single reading column, a compact contents list, large inline photographs aligned with the text, restrained captions, and clear heading/paragraph spacing. Its measured image interval of 979 words remains longer than the roughly 220-word average observed in the Việc Làm 24h long-form example.
- CNC has two inline images; its first inline image follows a long opening section and the final stretch has no extra image. MDF has two inline images concentrated toward the beginning; no verified exact MDF.H manufacturing/use photograph was found.
- The three updated articles read as a substantial improvement over their pre-release production captures in depth, organization, and image placement. Gỗ ghép exceeds the observed ACC Panel and An Cường word counts and has six body images versus five/eight observed; that does not establish a site-wide editorial standard or equal benchmark quality. CNC and MDF remain shorter and less image-rich than the Việc Làm 24h long-form examples.
- Seven newly added photos are real photographs from Pexels or Wikimedia Commons; rights, source pages, and any required CC BY-SA credit are recorded in the [asset manifest](image-asset-manifest.csv). Images were checked in the actual production render. There are still no rights-verified images for separate tràm/thông panels, surface-grade samples, or CAD/CAM drawings. Captions describe only what each image shows and do not claim a competitor’s facility or Tùng Phát stock.
- Only these three articles, shared article presentation, homepage CNC description, and public quote destinations were corrected. Other product, service, material, and article pages have not received a full editorial rewrite; do not describe the whole site as editorially corrected.

## Follow-up correction: project-panel side accents

- The Impeccable `side-tab` finding was a real visual issue. PR [#58](https://github.com/nkhaduy/tungphat/pull/58) removed the thick colored left rails from the “Yêu cầu” and “Kết quả” panels while retaining their soft background distinction and content. The detector returned no findings; no rule was suppressed.
- PR #58 merged as `a8b6aef15cf3c78cd19ff065a39044882054d319`. Required `verify` and `e2e` checks passed (8m16s and 10m13s); local verification passed, including E2E 121/121.
- The static production Worker `tungphat-static-assets` deployed that commit at 2026-12-04 11:06:41 UTC as version `3aa374da-171c-4ddd-be15-e2b6137f2133`, with 100% traffic allocation. The pre-deploy rollback version was `cc927304-5825-475f-ab9b-c0e5a4fbbb3b`.
- After deployment, `/`, `/du-an/`, `/bao-gia/`, `/bai-viet/go-ghep-la-gi/`, and `/cms-preview/` returned 200. HTTP-to-HTTPS and legacy-domain homepage redirects still resolved in one hop.
- No project-detail URL is published in the sitemap, so the changed panels could not be captured on a public detail page. The project listing route itself remains available. See [`project-panel-correction.json`](evidence/after/project-panel-correction.json) for the observed production checks and this visual-verification limitation.
- No CMS, D1, R2, supplier synchronization, or inventory production change was part of this correction.
