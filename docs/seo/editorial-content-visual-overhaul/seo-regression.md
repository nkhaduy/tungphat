# SEO regression report

## Preserved

- Main canonical host and static Worker architecture: no changes to domain, URL path, sitemap generation, redirect rules or CMS.
- All three article slugs and canonical URLs are unchanged. Their publication dates, author identity, CMS source path and content relations are retained; only the substantive edit date changed to 2026-12-02.
- Article Open Graph image follows the updated feature photo. Article structured data keeps published/modified dates and breadcrumb structure; the repeated FAQ content was removed, so no FAQ schema is added.
- The article index stays indexable with a self-canonical and crawlable article links. No new noindex or redirect rule was introduced.
- Catalogue codes, product metadata, pagination and contact components were not rewritten.

## Baseline evidence

The 2026-12-01 production crawl found 2,724 sitemap URLs, all HTTP 200, self-canonical and with exactly one H1. The sitemap's Google indexed status is explicitly unknown without GSC confirmation. Separate discovery checked 473 off-sitemap internal destinations; all returned HTTP 200. These are dated baseline measurements, not post-deployment claims.

Automated heading analysis found 60 paginated listing pages with an H1-to-H3 skip. It is a template-level semantic candidate, not a penalty finding; this release preserved the catalogue templates pending isolated QA. Fourteen near-duplicate pairs (23 unique endpoints) remain manual review candidates; none was consolidated. No indexation action was taken based on similarity alone.

## Post-build checks

Record output from `npm run verify` and the built static metadata/link checks here after execution. After deployment, record live response, canonical, robots, schema, sitemap and redirects in `release.md`. Until those checks run, post-release SEO status is pending.
