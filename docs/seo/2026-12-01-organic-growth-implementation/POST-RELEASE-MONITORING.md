# Post-release Monitoring Plan

Run this only after the scoped change is authorized and the deployed Worker/source revision is confirmed. Compare against the captured 2026-12-01 sitemap and the audit’s retained GSC, Lighthouse, media, and 30-query AI evidence. Do not promise immediate ranking or AI citation changes.

## Release day / first 48 hours

- Confirm deployed source SHA and Worker version.
- Repeat the 32-request no-follow matrix across current, `www`, and legacy hosts; verify HTTP redirects, HTTPS destinations, meaningful path/query preservation, status, final canonical, and response body.
- Confirm the live sitemap has the same 2,724 URL set and hash; spot-check all 60 catalogue pagination routes for status, canonical, robots, and H1→H2→H3.
- Check `/van-mdf/`, `/van-okal/`, `/van-mfc/`, `/mdf-chong-am/`, `/catalogue/page/61/`, and `/acrylic/` on desktop and 390px mobile. Confirm the Acrylic page has no broken removed-image requests.
- Check browser/network errors and the existing CSP/RUM behavior. Do not alter CSP unless the owner has selected the beacon state.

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
