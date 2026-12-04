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
| `git diff --check` | Pending after final documentation edits. |
| Required GitHub checks | Pending PR creation and CI. |
| Branch protection and mergeability | Revalidate immediately before merge; do not bypass or alter settings. |

The detailed production build reports and content metrics are in [benchmark-report.md](benchmark-report.md). Candidate desktop/mobile full-page captures are in [`evidence/after-local`](evidence/after-local/); those are local build evidence, not live production results. Current production captures are in [`evidence/before`](evidence/before/).

## Production release

| Field | Result |
|---|---|
| PR | Pending |
| Merge commit SHA | Pending |
| Static Worker name/environment | Pending revalidation from deployment config |
| Active Worker version before deploy (rollback target) | Pending live read before deploy |
| New Worker version | Pending deploy |
| Production traffic allocation | Pending verification; require 100% on the new version |
| Production screenshots | Pending capture for homepage, article listing, and three rewritten articles on desktop/mobile |
| Live route/SEO/contact checks | Pending |
| HTTP→HTTPS and legacy redirects | Pending live regression check |
| Console/broken-link/image checks | Pending live browser verification |

Do not mark this release deployed or verified until the deployment record contains the actual merge SHA, version IDs, traffic allocation, rollback target, and observed production results. Store final production screenshots in `evidence/after/` and update the result fields above after the live checks.

## Known editorial limitations before release

- The gỗ ghép article still has one 979-word interval between inline photographs.
- CNC photography is limited to the featured image and two inline machining photographs; the first inline image appears after roughly 816 words, and the final stretch has no additional image.
- MDF imagery is limited to a featured image and two inline material photographs; there is no verified exact photograph for MDF.H manufacture/use.
- No rights-verified photographs were found for separate tràm/thông panel samples, surface-grade samples, or CAD/CAM drawings. The current captions do not make unsupported claims about species, grade, Tùng Phát stock, or Tùng Phát facilities.
- Do not report the full website as editorially corrected: this release revises the three listed articles, homepage quote/service CTA destinations, and shared article presentation. Other pages have not received a full editorial rewrite.
