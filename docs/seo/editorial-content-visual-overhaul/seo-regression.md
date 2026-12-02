# SEO regression report

## Preserved

- Main canonical host and static Worker architecture: no changes to domain, URL path, sitemap generation, redirect rules or CMS.
- All three article slugs and canonical URLs are unchanged. Their publication dates, author identity, CMS source path and content relations are retained; only the substantive edit date changed to 2026-12-02.
- Article Open Graph image follows the updated feature photo. Article structured data keeps published/modified dates and breadcrumb structure; the repeated FAQ content was removed, so no FAQ schema is added.
- The article index stays indexable with a self-canonical and crawlable article links. No new noindex or redirect rule was introduced.
- Catalogue codes and product metadata were not rewritten. Pagination keeps its public paths, data, canonicals and load-more experience; the released output adds a bounded page-link window and an H2 before card H3s.

## Baseline evidence

The 2026-12-01 production crawl found 2,724 sitemap URLs, all HTTP 200, self-canonical and with exactly one H1. The sitemap's Google indexed status is explicitly unknown without GSC confirmation. Separate discovery checked 473 off-sitemap internal destinations; all returned HTTP 200. These are dated baseline measurements, not post-deployment claims.

Automated heading analysis found 60 paginated listing pages with an H1-to-H3 skip. It is a template-level semantic finding, not a penalty finding; the released template now renders an H2 before card H3s across those routes. Fourteen near-duplicate pairs (23 unique endpoints) remain manual review candidates; none was consolidated. No indexation action was taken based on similarity alone.

## Post-build checks

`npm run verify` passed on 2026-12-02 after the editorial and metadata fixes:

- Static export generated 3,661 routes and validated 2,724 sitemap URLs.
- 3,650 HTML pages were audited: 2,724 indexable and 926 noindex, with 0 invalid canonicals, duplicate title/description metadata, broken internal links, schema errors, sitemap errors, or AI crawler blockers.
- Structured data validation covered 3,651 documents. Internal link validation covered 3,652 HTML files and 298,407 links with 0 HTTP errors or redirects.
- Targeted regression tests cover article display dates, `knowledge.json` title/excerpt/date, related-article labels, sitemap `lastmod`, hero image fetch priority, image adaptation captions, and canonical Markdown links in `llms.txt`.
- Focused Playwright checks passed for the published pages, responsive widths, metadata, sitemap dates, image priority and CMS preview. Lighthouse SEO scored 100 on all six audited routes.

These build results are pre-release snapshots. After deployment, the live homepage, article listing, rewritten articles, Acrylic, catalogue/search/pagination/material-code routes, and contact page were checked on desktop and mobile; status, sampled canonical/robots/schema, the 2,724-URL live sitemap, HTTP-to-HTTPS current/legacy redirects, media, and browser errors passed. Full details and screenshots are in [`release.md`](release.md) and [`evidence/production/2026-12-02/`](evidence/production/2026-12-02/). GSC indexed status remains unknown; Lighthouse is a lab audit and does not establish rankings or field CWV.
