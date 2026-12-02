import { createHash } from "node:crypto";

function decodeXmlText(value) {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([\da-f]+);/gi, (_, code) => String.fromCodePoint(Number.parseInt(code, 16)));
}

export function parseSitemapXml(xml) {
  return [...xml.matchAll(/<loc>([\s\S]*?)<\/loc>/gi)]
    .map((match) => decodeXmlText(match[1].trim()))
    .filter(Boolean);
}

export function sitemapUrlSetSha256(urls) {
  const payload = [...new Set(urls.map((url) => url.trim()).filter(Boolean))].sort().join("\n");
  return createHash("sha256").update(`${payload}\n`).digest("hex");
}

export function compareUrlSets(baselineUrls, candidateUrls) {
  const baseline = baselineUrls.map((url) => url.trim()).filter(Boolean);
  const candidate = candidateUrls.map((url) => url.trim()).filter(Boolean);
  const baselineSet = new Set(baseline);
  const candidateSet = new Set(candidate);
  const candidateCounts = new Map();
  const baselineCounts = new Map();

  for (const url of baseline) baselineCounts.set(url, (baselineCounts.get(url) ?? 0) + 1);
  for (const url of candidate) candidateCounts.set(url, (candidateCounts.get(url) ?? 0) + 1);

  const added = [...candidateSet].filter((url) => !baselineSet.has(url)).sort();
  const removed = [...baselineSet].filter((url) => !candidateSet.has(url)).sort();
  const duplicateCandidateUrls = [...candidateCounts]
    .filter(([, count]) => count > 1)
    .map(([url]) => url)
    .sort();
  const duplicateBaselineUrls = [...baselineCounts]
    .filter(([, count]) => count > 1)
    .map(([url]) => url)
    .sort();

  return {
    baselineCount: baselineSet.size,
    candidateCount: candidateSet.size,
    added,
    removed,
    duplicateCandidateUrls,
    duplicateBaselineUrls,
    baselineSha256: sitemapUrlSetSha256(baseline),
    candidateSha256: sitemapUrlSetSha256(candidate),
    exactMatch: added.length === 0
      && removed.length === 0
      && duplicateCandidateUrls.length === 0
      && duplicateBaselineUrls.length === 0,
  };
}
