# Performance Before and After

## Decision

**No performance code change was retained.** The measurement evidence did not isolate a reproducible bottleneck. The audit’s field-data gap remains open; no CrUX or INP result is claimed.

## Current production mobile lab baseline

Repeated Lighthouse 13.6 / Chrome 158 runs used a 412×823 viewport, DPR 1.75, 150 ms RTT, 1.638 Mbps throughput, and 4× CPU slowdown. These are lab observations, not field Core Web Vitals.

| Template | Runs | LCP range | Median LCP | CLS |
|---|---:|---:|---:|---:|
| Multi-image material detail | 3 | 4.005–8.802 s | 7.410 s | 0 in sampled runs |
| Single-image material detail | 2 | 3.663–4.146 s | 3.905 s | 0 in sampled runs |
| CNC service | 2 | 3.488–4.207 s | 3.848 s | 0 in sampled runs |

The earlier audit’s run set recorded different medians (multi-image detail 6.433 s, single-image detail 4.255 s, CNC 3.678 s). The sets are reported separately because the LCP headline and phase breakdown did not agree consistently; they do not establish a post-release performance gain or regression.

## Rejected thumbnail-priority experiment

A temporary `fetchPriority="low"` candidate for lazy gallery thumbnails was tested in three local runs per side and then reverted.

| Local multi-image detail run | Median LCP | LCP resource-load phase |
|---|---:|---:|
| Base | 7.871 s | 271–304 ms |
| Candidate | 7.056 s | 293–573 ms |

The candidate’s headline median was lower, but the resource phase varied and worsened in some runs while the trace/render phases remained far below the LCP headline. The discrepancy exceeded six seconds, so the apparent LCP movement was not accepted as a reproducible win. No priority change is present in the release candidate.

## Image delivery evidence

Seven paced HEAD rechecks were made, one request per URL at a time. Two Acrylic figure variants returned 404; the five other sampled URLs that had previously timed out or returned server errors now returned 200. The two 404 references were removed from `/acrylic/`; the approved board-sample image already used by the page remains. The 1,917 URLs marked `NOT_CHECKED` in the audit were not retried, and no supplier upload, media sync, or derivative generation was run.

The multi-image template transferred 1.31 MB in the sampled Lighthouse run, with approximately 1.22 MB estimated savings from oversized thumbnails. Local source derivatives were not available, and the relevant supplier media rights remained `UNCONFIRMED`; no new derivative was generated.

## Remaining measurement work

- Obtain stable CrUX/PageSpeed Insights or Search Console web-vitals data; the audit-time PSI request returned HTTP 429 with zero daily quota.
- Obtain source media and rights/transform permissions before generating smaller responsive derivatives.
- Repeat controlled Lighthouse traces after the source and field evidence are available, and compare the same route, device settings, and LCP element.
- Do not claim performance improvement from the current lab samples; do not infer INP from LCP/CLS.
