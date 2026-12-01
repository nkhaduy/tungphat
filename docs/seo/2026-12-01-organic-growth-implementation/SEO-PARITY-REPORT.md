# SEO Parity and Discovery Report

## Sitemap parity

The production sitemap was captured from `https://gotungphat.com/sitemap.xml` on 2026-12-01 at 10:24:58 UTC. The sanitized URL inventory is `evidence/production-sitemap-baseline-2026-12-01.json`.

| Check | Production baseline | Candidate static build | Result |
|---|---:|---:|---|
| Sitemap URLs | 2,724 | 2,724 | Exact |
| Added URLs | — | 0 | Pass |
| Removed URLs | — | 0 | Pass |
| Duplicate URLs | — | 0 | Pass |
| Sorted URL-set SHA-256 | `df0318baba7bfe5e5d1a31b972c7d0a1ff6160b3048a937634cfb6718ffc146a` | Same | Pass |

`npm run verify` now runs `seo:check-sitemap-parity` after link validation. It checks exact URLs, duplicates, baseline count, and the stored set hash. Accepting a future sitemap change requires updating the baseline with a reason. Candidate metadata, self-canonicals, robots directives, and sitemap membership checks passed. No sitemap route was added or removed by this implementation.

## Sitemap-only internal-link graph

Before/after uses the same 2,724 production sitemap nodes and the same static anchor parser/BFS depth method. The earlier audit-capture anchor total is a separate crawl methodology and is not mixed into these numbers.

| Metric | Before | Candidate | Delta |
|---|---:|---:|---:|
| Static anchor occurrences | 261,959 | 262,191 | +232 |
| Unique source→destination pairs | 214,735 | 214,908 | +173 |
| Reachable sitemap routes | 2,724/2,724 | 2,724/2,724 | No change |
| Maximum depth | 61 | 17 | −44 |
| Routes deeper than 3 clicks | 59 | 57 | −2 |
| `/catalogue/page/61/` depth | 61 | 3 | −58 |

All 60 paginated catalogue routes are now at depth 17 or less. Pages 2 and 3 retain their existing destinations; pages 4–61 use the bounded first/last and nearby-page window. All 60 pages render the H1→range H2→card H3 outline. The change retains the `/catalogue/` load-more experience, page URLs, canonicals, indexability rules, and exact sitemap set.

The full static link validator also reported 3,652 HTML documents, 298,642 internal anchors, 235,673 source/destination relationships, zero redirect targets, zero HTTP 4xx/5xx targets, and zero missing trailing slashes.

## Indexability and metadata

The candidate static SEO audit reported 3,650 HTML pages, 2,724 indexable sitemap URLs, and 926 noindex URLs; it found zero invalid canonicals, duplicate titles/descriptions, broken links, schema errors, sitemap errors, AI crawler blockers, orphan pages, or thin indexable pages. The catalogue output audit checked 2,930 catalogue outputs: 2,621 indexable and 309 noindex. Those 309 exclusions remain governed by the existing quality policy; no mass-indexation change was made.

The audit-era source snapshot listed 2,910 catalogue records and 2,601 indexable records. The latest production-compatible source snapshot used here reports 2,930 outputs and 2,621 indexable, with the same 309 noindex exclusions. The candidate sitemap was compared to the current live 2,724-URL set, not the older source count; the current candidate exactly matches production.

## Redirect behavior and production boundary

Local Worker tests cover current-apex HTTP `/`, `/san-pham`, `/san-pham/`, `/catalogue/`, and paginated catalogue paths with an encoded query. Each receives 308 to the same HTTPS host/path/query and avoids the asset fetch. HTTPS requests continue normally. The live current apex was separately probed and still returns HTTP 200 for `/`, `/san-pham/`, `/catalogue/`, and `/catalogue/page/2/`; no deployment occurred. The legacy host already redirects HTTP to its HTTPS hostname and then to the current host, so its existing routing was left intact.

See `evidence/final-validation-summary.json` and the selected public-page screenshots in `evidence/screenshots/`.
