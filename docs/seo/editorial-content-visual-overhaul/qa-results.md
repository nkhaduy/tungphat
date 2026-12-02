# QA results

## Content and source review

- All three published article bodies were rewritten; each was checked for its intended query, technical scope, repeated paragraphs, forced links, unsupported company claims and image captions.
- The reference list distinguishes standards/guidance from product-specific claims. MEDITE MR is clearly one manufacturer's example, not a universal MDF claim.
- No inventory, capability or machine acceptance promise was added. The CNC copy reflects the current service-page intake guidance and calls out that a CAD-extension list is not published there.
- The URL inventory contains 3,197 records: 2,724 sitemap routes and 473 discovered off-sitemap internal destinations. Per-row assessment scope is included so template checks are not represented as human copy review.

### Internal editorial rubric

The following scores are internal editorial estimates against the requested 100-point rubric, not Google measurements. No article has a known critical accuracy, licensing or duplication issue.

| Article | Intent /15 | Depth /20 | Accuracy /20 | Writing /15 | Visual /15 | SEO /10 | Conversion /5 | Total |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| CNC file preparation | 15 | 18 | 19 | 14 | 15 | 9 | 4 | **94** |
| Gỗ ghép thanh | 15 | 18 | 19 | 14 | 14 | 9 | 4 | **93** |
| MDF thường / chống ẩm | 15 | 19 | 20 | 14 | 14 | 9 | 4 | **95** |

Scores reflect a source-backed general guide that avoids unsupported Tùng Phát specifications. Product-specific catalog facts and route-specific revisions remain follow-up work; they are not implied by these three pilot scores.

## Internal test evidence

- `npx vitest run tests/article-editorial.test.ts tests/live-seo-migration-baseline.test.ts --maxWorkers=2` — **PASS**, 2 test files and 9 tests.
- `npm run verify` — **PASS** (2026-12-02): lint, typecheck, 761 app tests, 314 supplier tests, 28 CMS integration tests, CMS Worker dry-run, static export, media and JS budgets, sitemap/canonical/metadata/schema checks, catalogue quality, internal links, and `git diff --check`.
- Static output checks: 3,661 routes generated; 2,724 sitemap URLs; 3,650 SEO-audited HTML pages; 0 invalid canonicals, duplicate titles/descriptions, broken internal links, invalid schema, sitemap errors, or AI crawler blockers. Internal-link validation covered 3,652 HTML files and 298,407 links with 0 HTTP errors and 0 redirects.
- `npx playwright test e2e/editorial-experience.spec.ts --reporter=list` — **PASS**, 5 scenarios (2026-12-02): published article layout, article index, homepage CNC carousel, Acrylic diagram, and CMS preview. Responsive checks span 320–1536px; screenshots cover 390/768/1024/1440px.
- Axe checks on the article header/reading region, listing header/content, and CNC carousel reported **0 serious or critical violations**. Carousel control targets measured at least 48 × 48px. The run found no page or hydration errors and no horizontal overflow at tested widths.
- Impeccable detector run against changed editorial components and CSS — **0 findings**. Manual Hallmark review of the changed article, listing, carousel and Acrylic illustration surface found no critical, major, or minor anti-patterns; the existing Tùng Phát visual identity and reading structure remain intact.
- `npm run images:check` — **PASS** for the delivered assets; it still reports unrelated oversized legacy source PNGs in the wider repository.

## Visual test matrix

| Route | 390px | 768px | 1024px | 1440px | Checks |
| --- | --- | --- | --- | --- | --- |
| CNC article | captured | captured | captured | captured | Heading rhythm, figures/captions, TOC, table, mobile related-links order |
| Gỗ ghép article | captured | captured | captured | captured | Reading column, figure, comparison table, mobile related-links order |
| MDF article | captured | captured | captured | captured | Image credit, technical comparison, responsive table |
| Article listing | captured | captured | captured | captured | Category navigation, cards, image credit, contact/header/footer |
| Acrylic product page | captured | captured | captured | captured | Concept diagram proportions, caption and overflow |

After screenshots are in `evidence/after/`. Full Playwright E2E suite, production visual checks, GSC/indexation review, and field Core Web Vitals are not claimed by this QA run.
