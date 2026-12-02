import { describe, expect, it } from "vitest";
import { resolveMaterialEditorialReferences } from "@/lib/material-editorial-references";
import { getMaterialEditorial } from "@/lib/product-editorial";

const auditedMaterialSlugs = [
  "chi-nep-nhua", "go-ghep-cao-su", "go-ghep-tram", "laminate",
  "mdf-chong-am", "melamine", "tam-veneer", "van-mdf", "van-mfc",
  "van-nhua-pvc", "van-okal", "van-plywood",
];

describe("audited material pages cite their technical reference sources", () => {
  it.each(auditedMaterialSlugs)("resolves source IDs and URLs for %s", (slug) => {
    const editorial = getMaterialEditorial(slug);
    expect(editorial?.references.length).toBeGreaterThan(0);
    const sources = resolveMaterialEditorialReferences(editorial!.references);
    expect(sources.length).toBeGreaterThan(0);
    expect(new Set(sources.map(({ url }) => url)).size).toBe(sources.length);
    expect(sources.every(({ title, url }) => title.length > 0 && url.startsWith("https://"))).toBe(true);
  });

  it("resolves sources for the CMS-managed solid wood panel page", () => {
    const sources = resolveMaterialEditorialReferences(["wood-panel-dataholz", "wood-handbook"]);
    expect(sources).toHaveLength(2);
    expect(sources.every(({ url }) => url.startsWith("https://"))).toBe(true);
  });
});
