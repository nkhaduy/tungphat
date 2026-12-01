import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { auditCataloguePages } from "../lib/catalogue-quality";
import { getPublicColorCodes } from "../lib/catalog/color-codes/public";

const outputDirectory = process.env.CATALOGUE_OUTPUT_DIR ?? "out";
const sitemapPath = path.join(outputDirectory, "sitemap.xml");
if (!existsSync(sitemapPath)) throw new Error(`Missing sitemap: ${sitemapPath}`);

const sitemapUrls = [...readFileSync(sitemapPath, "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
const codesByCanonical = new Map(getPublicColorCodes().map((record) => [
  new URL(record.canonicalRoute, "https://gotungphat.com").toString(),
  record,
]));
const report = auditCataloguePages({
  sitemapUrls,
  hasCatalogueProvenance(url) {
    const pathname = new URL(url).pathname;
    if (pathname.split("/").filter(Boolean).length !== 4) return undefined;
    const record = codesByCanonical.get(new URL(url).toString());
    return Boolean(record && [record.sourceUrl, ...record.sourceUrls].some((source) => /^https:\/\//i.test(source)));
  },
  readHtml(url) {
    const pathname = new URL(url).pathname;
    const file = pathname === "/"
      ? path.join(outputDirectory, "index.html")
      : path.join(outputDirectory, pathname, "index.html");
    if (!existsSync(file)) throw new Error(`Missing catalogue HTML: ${file}`);
    return readFileSync(file, "utf8");
  },
});

const reportPath = process.env.CATALOGUE_QUALITY_OUTPUT;
if (reportPath) {
  mkdirSync(path.dirname(reportPath), { recursive: true });
  writeFileSync(reportPath, `${JSON.stringify(report, null, 2)}\n`);
}
console.log(JSON.stringify(report.summary, null, 2));
if (report.summary.failed || report.configurationErrors.length) process.exitCode = 1;
