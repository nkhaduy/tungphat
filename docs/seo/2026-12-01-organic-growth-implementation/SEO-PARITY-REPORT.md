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

`npm run verify` now runs `seo:check-sitemap-parity` after link validation. It checks the exact trimmed URL set, duplicates, baseline count, and the stored set hash; it does not fetch production during ordinary local verification. A legitimate future sitemap change must update the tracked baseline explicitly: capture the intended production URL inventory and retrieval time, update `urls`, `urlCount`, and `sortedUrlSetSha256` together, and include the added/removed URL list and migration rationale in the review. Then run `npm run verify`; the guard reports the URL differences and rejects a baseline with an invalid count, duplicate, or hash. The baseline is never rewritten by the check. Candidate metadata, self-canonicals, robots directives, and sitemap membership checks passed. No sitemap route was added or removed by this implementation.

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

The pre-release static link validator reported 3,652 HTML documents, 298,642 internal anchors, 235,673 source/destination relationships, zero redirect targets, zero HTTP 4xx/5xx targets, and zero missing trailing slashes. The final deployment gate later validated 298,644 internal links with zero failures; that production release evidence is recorded in `../editorial-content-visual-overhaul/release.md`.

## Indexability and metadata

The candidate static SEO audit reported 3,650 HTML pages, 2,724 indexable sitemap URLs, and 926 noindex URLs; it found zero invalid canonicals, duplicate titles/descriptions, broken links, schema errors, sitemap errors, AI crawler blockers, orphan pages, or thin indexable pages. The catalogue output audit checked 2,930 catalogue outputs: 2,621 indexable and 309 noindex. Those 309 exclusions remain governed by the existing quality policy; no mass-indexation change was made.

The count difference is route composition, not 20 new material records. The supplier adapters and generated output reconcile as follows:

| Route type | Count | Indexable | Noindex |
| --- | ---: | ---: | ---: |
| Material detail routes | 2,910 | 2,601 | 309 |
| Supplier catalogue hubs (`/catalogue/{supplier}/`) | 3 | 3 | 0 |
| Supplier/material category hubs | 15 (An Cường 8, Ba Thanh 2, Thanh Thuỳ 5) | 15 | 0 |
| Additional brand pages (`/thuong-hieu/ba-thanh/`, `/thuong-hieu/thanh-thuy/`) | 2 | 2 | 0 |
| Supplier output audit total | 2,930 | 2,621 | 309 |

The current `getPublicColorCodes()` source returns 2,910 material records, and the adapter route claims contain the same 2,910 detail routes described by the audit, with the same 309 noindex exclusions; the 20 additional audited outputs are landing pages. The supplier output audit excludes the general `/catalogue/` utility and its 60 pagination routes. The static `/catalogue/` path family contains 2,910 detail routes, 18 supplier/category hubs, the root utility, and 60 paginated listing pages (2,989 HTML outputs total). No catalogue data was modified to reconcile these counts. The candidate sitemap was compared to the current live 2,724-URL set, not the source-record or route-claim count; it exactly matches production.

**Finding ID cross-check:** the source audit's `prioritized-findings.csv` defines TP-SEO-002 as the owner-dependent migration/GSC/GA4 data task. The release brief also labels exact sitemap parity as TP-SEO-002. To preserve the canonical audit disposition and avoid claiming owner data was obtained, this report tracks sitemap parity as a release safeguard and keeps TP-SEO-002 owner-dependent.

## Redirect behavior and production boundary

Local Worker tests cover current-apex HTTP `/`, `/san-pham`, `/san-pham/`, `/catalogue/`, an encoded catalogue path, and a paginated catalogue path with encoded query data. Each receives 308 to the same HTTPS host/path/query and avoids the asset fetch. After deployment, live checks confirmed HTTP-to-HTTPS normalization for static article routes and other sampled current-host routes, with path/query preservation. Legacy `mdftungphat.com` HTTP and HTTPS routes reach canonical HTTPS `gotungphat.com`. The final static Worker version, exact tested routes, production sitemap result, and browser evidence are in [`../editorial-content-visual-overhaul/release.md`](../editorial-content-visual-overhaul/release.md). The separate complete 32-request matrix across all host/path combinations remains a monitoring follow-up.

See `evidence/final-validation-summary.json` and the selected public-page screenshots in `evidence/screenshots/`.
