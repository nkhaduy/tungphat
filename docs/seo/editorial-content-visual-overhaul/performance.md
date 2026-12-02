# Performance comparison

## Asset payload

The three delivered photo files total **204,314 bytes**. Their recorded original files total **8,758,645 bytes**, a **97.7%** reduction for those files. Six original diagrams are served as SVG totaling **18,565 bytes**; their larger WebP conversions (206,656 bytes in total) were removed before build.

## Page-level lab snapshot before release

Measured 2026-12-02 in Chromium with Playwright at 1440 × 900, one fresh browser context per route, no warm cache, navigation to `DOMContentLoaded`, and a 900 ms observation window. The live column is the current production version before this change; the local column is the verified static export served at `127.0.0.1:4173`. Transfer is the sum of same-origin Resource Timing `transferSize`; requests are same-origin resource entries. Cross-origin assets are excluded from transfer bytes. Values are one-run diagnostics, not a Lighthouse or field-CWV report.

| Route | Live same-origin transfer / requests | Local same-origin transfer / requests | Live TTFB / LCP / CLS | Local TTFB / LCP / CLS |
| --- | ---: | ---: | ---: | ---: |
| `/` | 836.5 KiB / 48 | 707.9 KiB / 46 | 103 / 620 ms / 0.000 | 4 / 64 ms / 0.000 |
| `/bai-viet/` | 374.0 KiB / 29 | 372.7 KiB / 29 | 68 / 616 ms / 0.000 | 1 / 52 ms / 0.000 |
| CNC article | 467.0 KiB / 31 | 374.7 KiB / 30 | 220 / 832 ms / 0.021 | 2 / 40 ms / 0.000 |
| Gỗ ghép article | 462.8 KiB / 31 | 406.1 KiB / 29 | 89 / 444 ms / 0.000 | 2 / 36 ms / 0.000 |
| MDF article | 437.1 KiB / 31 | 392.1 KiB / 31 | 92 / 528 ms / 0.000 | 1 / 36 ms / 0.000 |
| `/acrylic/` | 456.5 KiB / 35 | 377.5 KiB / 35 | 101 / 540 ms / 0.000 | 1 / 32 ms / 0.000 |

Do not treat local and live timing values as a controlled performance comparison: the local server removes network and CDN latency and uses a different cache/compression path. The transfer figures are useful as a same-browser directional check, with cross-origin resources omitted. A post-release Lighthouse/performance run with the same route and viewport has not been recorded; field LCP/CLS/INP and Google Search Console are not measured here. No ranking or user-outcome gain is inferred.

## Lighthouse before/after protocol

Lighthouse CLI 13.6.0 with Chrome for Testing 1228 was run once per route on 2026-12-02, using mobile emulation and categories Performance, Accessibility, Best Practices, SEO, and Agentic Browsing. The production values below are the current site before release; the local values are from the verified static export and do not share the production Worker/CDN/compression/cache path. The production release has since been verified functionally and visually, but the same Lighthouse command has not been repeated against the new production version.

| Route | Production before: Perf / A11y / Best / SEO | Production LCP / CLS / TBT / bytes | Local export: Perf / A11y / Best / SEO | Local LCP / CLS / TBT / bytes |
| --- | --- | --- | --- | --- |
| `/` | 92 / 100 / 92 / 100 | 3.1 s / 0 / 0 ms / 1,028 KiB | 92 / 100 / 100 / 100 | 3.4 s / 0 / 10 ms / 987 KiB |
| `/bai-viet/` | 97 / 100 / 92 / 100 | 2.0 s / 0 / 10 ms / 905 KiB | 94 / 100 / 100 / 100 | 3.0 s / 0 / 0 ms / 876 KiB |
| CNC article | 98 / 100 / 92 / 100 | 1.8 s / 0 / 10 ms / 526 KiB | 91 / 100 / 100 / 100 | 3.5 s / 0 / 0 ms / 405 KiB |
| Gỗ ghép article | 98 / 100 / 92 / 100 | 1.9 s / 0 / 0 ms / 522 KiB | 91 / 100 / 100 / 100 | 3.5 s / 0 / 0 ms / 423 KiB |
| MDF article | 99 / 100 / 92 / 100 | 1.7 s / 0.023 / 10 ms / 496 KiB | 92 / 100 / 100 / 100 | 3.4 s / 0 / 0 ms / 396 KiB |
| `/acrylic/` | 95 / 100 / 92 / 100 | 2.8 s / 0 / 10 ms / 459 KiB | 91 / 100 / 100 / 100 | 3.5 s / 0 / 0 ms / 363 KiB |

The local run's LCP is 3.0–3.5 seconds and should not be read as a production regression or improvement because it uses a localhost server instead of the production edge path. Best Practices increased from 92 to 100 in the local run. Agentic Browsing is unverified in both runs: Chrome for Testing 1228 resolves to Chrome 149, below the [documented Chrome 150 minimum](https://developer.chrome.com/docs/lighthouse/agentic-browsing/scoring). Do not interpret the category's emitted 67% and 100% values as scores or validated pass ratios. Re-run this category with a supported browser if that audit is needed. These single-run lab snapshots do not establish field CWV, INP, or SEO ranking outcomes.

Production route, responsive-layout and image checks passed after deployment; details are in [QA results](qa-results.md#post-deployment-production-checks) and [`release.md`](release.md). This is not a post-release lab or field performance measurement. No improvement claim is made for Lighthouse scores, Core Web Vitals, or rankings.
