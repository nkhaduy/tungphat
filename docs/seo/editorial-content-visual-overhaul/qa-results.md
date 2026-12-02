# QA results

## Content and source review

- All three published article bodies were rewritten; each was checked for its intended query, technical scope, repeated paragraphs, forced links, unsupported company claims and image captions.
- The reference list distinguishes standards/guidance from product-specific claims. MEDITE MR is clearly one manufacturer's example, not a universal MDF claim.
- No inventory, capability or machine acceptance promise was added. The CNC copy reflects the current service-page intake guidance and calls out that a CAD-extension list is not published there.
- The URL inventory contains 3,197 records: 2,724 sitemap routes and 473 discovered off-sitemap internal destinations. Per-row assessment scope is included so template checks are not represented as human copy review.
- Follow-up review completed the remaining scoped actions: three CNC service pages now have distinct, source-backed guidance; 13 concise material pages were reviewed and kept with visible technical references; 60 paginated catalogue routes gained an H2 before card H3s; and 15 supplier listings were verified as already having a continuous heading hierarchy.
- The 23 duplicate-heuristic Laminate URLs were checked against the local supplier records: each has a distinct An Cường code, canonical route and supplier source URL. They remain separate lookup pages; no redirect or canonical consolidation was warranted.

### Internal editorial rubric

The following scores are internal editorial estimates against the requested 100-point rubric, not Google measurements. No article has a known critical accuracy, licensing or duplication issue.

| Article | Intent /15 | Depth /20 | Accuracy /20 | Writing /15 | Visual /15 | SEO /10 | Conversion /5 | Total |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| CNC file preparation | 15 | 18 | 19 | 14 | 15 | 9 | 4 | **94** |
| Gỗ ghép thanh | 15 | 18 | 19 | 14 | 14 | 9 | 4 | **93** |
| MDF thường / chống ẩm | 15 | 19 | 20 | 14 | 14 | 9 | 4 | **95** |

Scores reflect source-backed general guides that avoid unsupported Tùng Phát specifications. They cover these three articles only; product-page and service-page editorial decisions are recorded separately in the URL audit and are not included in the article scores.

## Internal test evidence

- `npx vitest run tests/article-editorial.test.ts tests/live-seo-migration-baseline.test.ts --maxWorkers=2` — **PASS**, 2 test files and 9 tests.
- `npm run verify` — **PASS** (2026-12-02): lint, typecheck, 798 app tests, 314 supplier tests, 28 CMS integration tests, CMS Worker dry-run, static export, media and JS budgets, sitemap/canonical/metadata/schema checks, catalogue quality, internal links, exact 2,724-URL sitemap parity, and `git diff --check`.
- Static output checks: 3,661 routes generated; 2,724 sitemap URLs; 3,650 SEO-audited HTML pages; 0 invalid canonicals, duplicate titles/descriptions, broken internal links, invalid schema, sitemap errors, or AI crawler blockers. Internal-link validation covered 3,652 HTML files and 298,644 links with 0 HTTP errors and 0 redirects.
- `npm run test:e2e` — **PASS**, 117 scenarios (2026-12-02), including published article layout, article index, homepage CNC carousel, Acrylic diagram, CMS preview, catalogue pagination headings, all three CNC service pages and citations, and material-page references. Responsive checks span 320–1920px; the editorial screenshots cover 390/768/1024/1440px.
- Axe checks on the article header/reading region, listing header/content, and CNC carousel reported **0 serious or critical violations**. Carousel control targets measured at least 48 × 48px. The run found no page or hydration errors and no horizontal overflow at tested widths.
- Impeccable detector run against changed editorial components and CSS — **0 findings**. Manual Hallmark review of the changed article, listing, carousel and Acrylic illustration surface found no critical, major, or minor anti-patterns; the existing Tùng Phát visual identity and reading structure remain intact.
- `npm run images:check` — **PASS** for the delivered assets; it still reports unrelated oversized legacy source PNGs in the wider repository.

## Web Quality and Lighthouse

Lighthouse CLI 13.6.0 / Chrome for Testing 1228 ran against the verified static export using mobile emulation. Each route was measured once; these are lab snapshots rather than field Core Web Vitals. The matching pre-release production baseline is in `performance.md`; post-release production measurements remain pending.

| Route | Performance | Accessibility | Best practices | SEO | Agentic browsing | LCP | CLS | Transferred page bytes |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `/` | 92 | 100 | 100 | 100 | Not verified | 3.4 s | 0.000 | 987 KiB |
| `/bai-viet/` | 94 | 100 | 100 | 100 | Not verified | 3.0 s | 0.000 | 876 KiB |
| CNC article | 91 | 100 | 100 | 100 | Not verified | 3.5 s | 0.000 | 405 KiB |
| Gỗ ghép article | 91 | 100 | 100 | 100 | Not verified | 3.5 s | 0.000 | 423 KiB |
| MDF article | 92 | 100 | 100 | 100 | Not verified | 3.4 s | 0.000 | 396 KiB |
| `/acrylic/` | 91 | 100 | 100 | 100 | Not verified | 3.5 s | 0.000 | 363 KiB |

Local LCP is above Lighthouse's 2.5-second “good” threshold on these six lab runs. The local static server does not use the production Worker/CDN, compression, or cache path, so these LCP values cannot be compared directly with the live baseline. The post-deployment run on the same routes and Lighthouse setup is required to assess release impact. No field LCP, INP, CrUX, or Search Console result is claimed.

The Agentic Browsing output is **not verified**: the run used Chrome for Testing 1228 (Chrome 149), while the [Lighthouse guidance requires Chrome 150 or later](https://developer.chrome.com/docs/lighthouse/agentic-browsing/scoring). Its experimental category output is excluded from this QA result. The independent `llms.txt` rewrite is covered by a regression test, and image fetch priority is checked by E2E assertions.

The static web-quality analyzer reported **0 actionable issues** across the four article pages, homepage, and Acrylic page. Its 120 warnings were matches for the standard `http://www.w3.org/2000/svg` namespace in inline SVG, confirmed not to be HTTP resources.

## Visual test matrix

| Route | 390px | 768px | 1024px | 1440px | Checks |
| --- | --- | --- | --- | --- | --- |
| CNC article | captured | captured | captured | captured | Heading rhythm, figures/captions, TOC, table, mobile related-links order |
| Gỗ ghép article | captured | captured | captured | captured | Reading column, figure, comparison table, mobile related-links order |
| MDF article | captured | captured | captured | captured | Image credit, technical comparison, responsive table |
| Article listing | captured | captured | captured | captured | Category navigation, cards, image credit, contact/header/footer |
| Acrylic product page | captured | captured | captured | captured | Concept diagram proportions, caption and overflow |

After screenshots are in `evidence/after/`. The full Playwright suite and local visual checks passed. Post-release production checks, GSC/indexation review, and field Core Web Vitals remain pending deployment.
