import { readFileSync } from "node:fs";
import { compareUrlSets, parseSitemapXml, sitemapUrlSetSha256 } from "./lib/sitemap-parity.mjs";

const baselinePath = process.env.SEO_SITEMAP_BASELINE
  ?? "docs/seo/2026-12-01-organic-growth-implementation/evidence/production-sitemap-baseline-2026-12-01.json";
const candidatePath = process.env.SEO_CANDIDATE_SITEMAP ?? "out/sitemap.xml";
const baseline = JSON.parse(readFileSync(baselinePath, "utf8"));
const candidate = parseSitemapXml(readFileSync(candidatePath, "utf8"));
const baselineIntegrityValid = Array.isArray(baseline.urls)
  && baseline.urlCount === baseline.urls.length
  && new Set(baseline.urls).size === baseline.urls.length
  && baseline.sortedUrlSetSha256 === sitemapUrlSetSha256(baseline.urls);
const comparison = compareUrlSets(baseline.urls ?? [], candidate);

console.log(JSON.stringify({
  baselinePath,
  candidatePath,
  baselineRetrievedAt: baseline.retrievedAt,
  baselineIntegrityValid,
  ...comparison,
}, null, 2));

if (!baselineIntegrityValid || !comparison.exactMatch) {
  if (!baselineIntegrityValid) console.error("Production sitemap baseline integrity check failed.");
  if (comparison.added.length || comparison.removed.length) {
    console.error("Sitemap URL set differs from the verified production baseline; record an explicit migration rationale before accepting a new baseline.");
  }
  if (comparison.duplicateCandidateUrls.length) {
    console.error(`Candidate sitemap contains duplicate URLs: ${comparison.duplicateCandidateUrls.join(", ")}`);
  }
  if (comparison.duplicateBaselineUrls.length) {
    console.error(`Production sitemap baseline contains duplicate URLs: ${comparison.duplicateBaselineUrls.join(", ")}`);
  }
  process.exit(1);
}

console.log(`Exact sitemap URL parity passed: ${comparison.candidateCount} URLs.`);
