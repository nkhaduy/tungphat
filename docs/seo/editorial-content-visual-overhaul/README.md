# Editorial, content and visual overhaul — historical release record

This directory records the previous release and its screenshots, image sources, and verification. The previous release's visitor-facing SVG diagrams and Wikimedia image captions have since been retired. Current editorial corrections, asset permissions, and release verification are maintained in [`editorial-quality-correction`](../editorial-quality-correction/README.md).

**Scope:** production website `https://gotungphat.com/` and the static-site source that serves it. **Baseline:** production crawl captured 2026-12-01; visual snapshots are in [`evidence/before/`](evidence/before/). This release does not change routes, canonical domains, publication dates, catalogue data, CMS records, redirects or robots directives.

## Executive summary

The complete production sitemap inventory contains **2,724 URLs**. An additional crawl checked **473 off-sitemap internal destinations**, for **3,197 URL records** in [`content-url-audit.csv`](content-url-audit.csv). All 2,724 sitemap URLs returned HTTP 200, self-canonicalized and had one H1 in the baseline crawl. Google indexation was not verified; sitemap presence is not proof of indexation. See the separate [executive summary](executive-summary.md).

The three published knowledge articles were rewritten to answer their material or CNC search intent, cite technical sources, and use licensed photographs and original diagrams. The article index and shared article presentation were improved; mobile related links now follow the article body. The homepage CNC carousel and Acrylic page no longer use the pre-existing AI visuals found in those components. Six diagrams were authored and are served directly as compact SVGs; three sourced photographs were optimized and integrated with visible credit, license and modification information.

The site-wide route map is complete as a crawl and template-level disposition, with individual editorial review clearly distinguished from automated route evidence. The three published articles, article index and selected image/component changes received individual review. Most catalogue and other content URLs were reviewed through their route/template evidence, not line-by-line by an editor. See the CSV's `content_review_scope` column. In this inventory, `KEEP` means preserve in this release; it does not certify content quality. Classifications are triage recommendations grounded in route/template evidence and must not be read as 3,197 pages individually copy-edited.

## Baseline findings

- **2,724/2,724** sitemap URLs returned HTTP 200 and matched their canonical URL.
- **473/473** additional internal destinations returned HTTP 200 in the discovery crawl.
- **2,724/2,724** sitemap URLs had exactly one H1. The baseline found **60 paginated listing pages** with an H1-to-H3 hierarchy skip; the released catalogue template now supplies an H2 before card H3 headings across those routes.
- The duplicate-content dataset contains **14 near-duplicate candidate pairs** (23 unique endpoints). These are heuristic candidates, not confirmed duplicate intent; no URL was merged, redirected or noindexed.
- Catalogue quality data is aggregate: 2,910 color-code routes across supplier snapshots, 2,727 flagged “needs enrichment,” and 48 empty thumbnails (Ba Thanh). These flags are not Google indexing signals and were not used to delete or deindex routes.
- The separate image URL audit reported 3 persistent HTTP 500 responses, 2 HTTP 404 responses and 1,917 not checked. It covers the existing site's image references and is not a claim that every image is broken; provenance for unchanged catalogue media still needs record-level review.

## Delivered artifacts

- [Full URL-by-URL inventory and disposition](content-url-audit.csv) · [inventory summary](inventory-summary.json)
- [Executive summary](executive-summary.md)
- [Competitor benchmark](competitor-benchmark.md) · [search intent map](search-intent-map.csv)
- [Editorial style guide](editorial-style-guide.md) · [rewrite log](content-rewrite-log.md)
- [Before/after comparison](before-after.md) · [technical fact-check](technical-fact-check.md)
- [Image asset manifest](image-asset-manifest.csv) · [licensing report](image-licensing.md)
- [Design system](design-system.md) · [SEO regression report](seo-regression.md)
- [QA results](qa-results.md) · [performance comparison](performance.md)
- [Release and rollback record](release.md)
- [Before screenshots](evidence/before/) · [local after screenshots](evidence/after/) cover the three articles, article index, homepage and Acrylic page at 390, 768, 1024 and 1440px. [Production before/after captures](evidence/production/2026-12-02/) cover eight routes at 390×900 and 1440×900.

## Release state

The editorial release is deployed and production-verified. The protected PR chain, CI, Worker version and allocation, rollback target, redirect fix, route audit, screenshots and remaining limits are recorded in [`release.md`](release.md). No ranking, traffic or AI citation increase is claimed from editorial work alone. Follow-up gaps remain: most catalogue and other content was not individually copy-edited, and field Core Web Vitals, Search Console indexation, and the untested legacy image queue need separate measurement.
