# Organic Growth Implementation Report

**Implementation report originally captured:** 2026-12-01
**Release status updated:** 2026-12-02 — merged and deployed; production verification is recorded below and in [release readiness](RELEASE-READINESS.md).
**Implementation branch:** `codex/seo-entity-analytics-quality`
**Base:** `7b9817423877356be160efd5a290bee3d540ced0`
**Implementation HEAD before this report commit:** `0a7ef5685dd65085d08275aace93bbe1fe9be06f`

## Executive summary

The isolated implementation converts the independently actionable audit findings into source changes while preserving public routes, sitemap membership, existing noindex policy, catalogue filters/load-more behavior, and the current visual system. Nine scoped implementation commits are recorded in [CHANGE-INVENTORY.csv](CHANGE-INVENTORY.csv).

- HTTP requests to the current apex receive a permanent 308 to the same HTTPS host, path, and query. This behavior was tested locally and subsequently confirmed in production for static article routes and the targeted current/legacy host matrix; see the [release record](../editorial-content-visual-overhaul/release.md).
- Catalogue pagination now uses a bounded first/last and nearby-page window and a visible H2 before card H3 headings. On the exact same 2,724 production sitemap URL set, maximum crawl depth fell from 61 to 17; `/catalogue/page/61/` moved from depth 61 to 3.
- High-priority material answers are placed on mapped pages: MDF/MFC comparison on `/van-mdf/`, MFC definition on `/van-okal/`, green-core limitation on `/mdf-chong-am/`, and concise selection guidance on `/van-mfc/`.
- The two confirmed 404 Acrylic illustration references and their unsupported caption were removed. The existing approved board-sample gallery image and surrounding copy remain.
- Analytics session measures now distinguish contact intent, quote intent, and form submissions. No click is labelled a qualified lead. GA4 property scope and event delivery remain owner-gated.
- The current internal business identity record uses `gotungphat.com`; two current branch addresses and the public phone were checked against the live contact page. GBP and third-party listings were not changed.

## Verification results

- `npm run verify` — exit 0. This includes lint, typecheck, 773 application tests, supplier validation, 314 supplier tests, CMS lint/typecheck/28 integration tests, CMS Cloudflare build dry-run, static export, internal-link validation, and exact sitemap parity.
- `npm run test:e2e` — exit 0, 111/111 browser tests passed.
- Candidate sitemap — 2,724 URLs, exact set parity with the captured production sitemap, zero additions, removals, or duplicates; both sorted URL-set hashes are `df0318baba7bfe5e5d1a31b972c7d0a1ff6160b3048a937634cfb6718ffc146a`.
- Static audit — 3,650 HTML pages in the SEO output audit; 2,724 indexable sitemap URLs; zero invalid canonicals, duplicate titles/descriptions, broken links, schema errors, sitemap errors, AI crawler blockers, orphan pages, or thin indexable pages. The catalogue SEO audit checked 2,930 catalogue outputs: 2,621 indexable and 309 noindex, with zero invalid JSON-LD, brand mismatches, or orphan indexable pages.
- Internal-link validation — 3,652 HTML documents, 298,642 internal anchors, 235,673 source/destination relationships, zero redirect targets, zero HTTP 4xx/5xx, and zero missing trailing slashes.
- Browser review — changed catalogue, content, and Acrylic routes were checked at mobile and desktop sizes. The comparison table scrolls inside its existing frame; no document overflow was observed. The existing styling remains in place.

Full sanitized metrics and screenshots are in `evidence/`. Finding-by-finding decisions are in [FINDING-DISPOSITION.csv](FINDING-DISPOSITION.csv).

## Findings and release boundary

Implemented and verified locally: TP-SEO-001, TP-SEO-010, TP-SEO-012 (measurement taxonomy only), TP-SEO-013 (canonical business record only), TP-SEO-014, and TP-SEO-018. TP-SEO-006 is partially resolved for the two confirmed Acrylic references. TP-SEO-003 is retired as a false positive; TP-SEO-004 is already valid under Google’s breadcrumb guidance; TP-SEO-008 was resolved and revalidated in PR #42; TP-SEO-009’s 309 noindex exclusions were preserved.

Owner or external evidence is still required for TP-SEO-002, 005–007, 011–013, 015–017. The complete disposition, evidence, test, limitation, commit, and release status for all 18 IDs is recorded in the CSV.

The implementation was merged through [PR #44](https://github.com/nkhaduy/tungphat/pull/44), then included in the protected editorial/CSP release chain through PRs [#45](https://github.com/nkhaduy/tungphat/pull/45), [#46](https://github.com/nkhaduy/tungphat/pull/46), and [#47](https://github.com/nkhaduy/tungphat/pull/47). The final deployed source is `21d90552d26268b9e13d3b7479cad3a5d28ae8ec`; the Worker is at 100% traffic. The initial report's locally verified figures above remain historical snapshots. Actual CI, deployment, rollback target, production routes, redirect outcomes, and coverage limits are recorded in [release readiness](RELEASE-READINESS.md) and the [editorial release log](../editorial-content-visual-overhaul/release.md).

## Material risks and limits

- The 1,917 public image URLs left unchecked in the audit were not retried. Seven previously problematic URLs were rechecked sequentially; two Acrylic URLs remained 404 and five other previously failing URLs returned 200. No broad media sync or upload was run.
- Image rights remain unconfirmed across the supplier-image population. No replacement image, derivative, grade, stock, or capability claim was invented.
- Lab LCP variance and trace/headline disagreement did not support a reproducible performance fix. No performance code change was retained, and no CrUX/INP result is claimed.
- A single personalized Google AI Mode benchmark and one supplemental ChatGPT Search pilot are observations, not market-wide visibility or citation-share measurements. No ranking or citation uplift is claimed.
- The requested `tungphat-seo` skill was searched for in available skill locations and was not present. The repository `tung-phat-writing` skill and verified audit methodology were used for Vietnamese copy.

## Next step

Continue with [POST-RELEASE-MONITORING.md](POST-RELEASE-MONITORING.md). The targeted production route and redirect checks are complete; a full 32-request multi-host matrix, matched post-release Lighthouse run, field/GSC measurement, and the 30-query AI benchmark remain follow-up items.
