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

Do not treat local and live timing values as a controlled performance comparison: the local server removes network and CDN latency and uses a different cache/compression path. The transfer figures are useful as a same-browser directional check, with cross-origin resources omitted. A post-release live run will use the same route, viewport and script; field LCP/CLS/INP and Google Search Console are not measured here. No ranking or user-outcome gain is inferred.
