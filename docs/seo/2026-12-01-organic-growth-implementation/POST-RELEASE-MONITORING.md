# Post-release Monitoring Plan

The release-day production check was completed on 2026-12-02. The active Worker/source, 100% allocation, rollback target, route results, and redirect behavior are recorded in [`../editorial-content-visual-overhaul/release.md`](../editorial-content-visual-overhaul/release.md). Continue this plan for unmeasured outcomes; compare against the captured 2026-12-01 sitemap and retained GSC, Lighthouse, media, and 30-query AI evidence. Do not promise immediate ranking or AI citation changes.

## Release day / first 48 hours

### Completed initial production check (2026-12-02)

- Confirmed source SHA `21d90552d26268b9e13d3b7479cad3a5d28ae8ec`, Worker version `39e354cc-6b9b-4495-bec0-5686d89e60a2`, and 100% traffic allocation; pre-deployment rollback target is version `094096dd-6e2f-4be5-8a3e-f0d550c6b6cf`.
- Checked 11 production routes on desktop and mobile, sitemap/robots/canonical/schema samples, catalogue search and pagination, contact links, media loading, and targeted current/legacy-domain HTTP-to-HTTPS redirects. No browser errors, bad responses, broken images, or overflow were found. The exact route evidence and 16 production screenshots are in `../editorial-content-visual-overhaul/evidence/production/2026-12-02/`.
- Confirmed the reported static article HTTP-to-HTTPS blocker was fixed. The Cloudflare Insights CSP header precedence issue was also resolved before final acceptance.

### Remaining early monitoring

- Confirm deployed source SHA and Worker version.
- Run the full 32-request no-follow matrix across current, `www`, and legacy hosts; the initial targeted checks did not cover every host/path combination. Verify HTTP redirects, HTTPS destinations, meaningful path/query preservation, status, final canonical, and response body.
- Confirm the live sitemap has the same 2,724 URL set and hash; spot-check all 60 catalogue pagination routes for status, canonical, robots, and H1→H2→H3.
- Check `/van-mdf/`, `/van-okal/`, `/van-mfc/`, `/mdf-chong-am/`, `/catalogue/page/61/`, and `/acrylic/` on desktop and 390px mobile. Confirm the Acrylic page has no broken removed-image requests.
- Continue observing browser/network errors and CSP/RUM behavior; the final release browser run was clean after the header-precedence fix.

## 30 days

- Compare matched date ranges in both GSC properties by page, query, device, and country. Track impressions/clicks, indexed pages, canonical selection, redirects, and crawl/indexing reasons separately for old and current hosts.
- Verify GA4 stream host scope and consent. Report phone, Zalo, email/map contact intent, quote intent, form submissions, and qualified inquiries as separate measures; only call an inquiry qualified when the business has a validated definition.
- Review mobile CrUX/PSI field LCP/INP/CLS if available. Keep Lighthouse as a separate lab series with the same route and device settings.
- Resume the 1,917-image queue only after the CDN is stable, using the paced one-request-per-host process and explicit `NOT_CHECKED` accounting.

## 60 days

- Compare catalogue query/page cohorts and material-code/supplier landing pages across matched periods; review indexation and canonical reasons before proposing any policy changes.
- Re-run the same 30 Vietnamese Google AI Mode prompts with the same wording, language, location context, and search mode where practical. Save answer UI/source observations with date/session context; label unknown citations rather than infer them.
- Repeat mobile lab traces on the same material, catalogue, and CNC templates. Investigate only if the LCP element and phases agree across runs and the change can be isolated.

## 90 days

- Reconcile GSC, analytics, GBP owner exports, conversion definitions, and technical release evidence. Compare non-brand commercial queries, code lookups, contact intent, and verified qualified inquiries.
- Review actual old-host referrals and redirect/canonical behavior; update only owner-approved URLs and listings.
- Present AI answer observations as session-level evidence, not citation share or market-wide ranking. Decide whether to continue content revisions, translation work, or media optimization from measured demand and supplier evidence.

## Escalation conditions

Investigate immediately if the live sitemap set changes unexpectedly, an intended indexable route becomes noindex/4xx, an HTTP route stays HTTP after deployment, a relevant legacy path loses its destination, a changed page has horizontal overflow or broken media, or a valid lead event stops reaching its confirmed analytics destination. Roll back only under the authorized production procedure and the recorded target in `RELEASE-READINESS.md`.
