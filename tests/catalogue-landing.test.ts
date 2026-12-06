import { describe, expect, it } from "vitest";
import type { CatalogSearchEntry } from "@/lib/catalog/core/types";
import { buildCatalogueFilterHref, buildCatalogueLandingData } from "@/lib/catalog/landing";
import { getCatalogueListingEntries } from "@/lib/catalog/listing";

const entries: CatalogSearchEntry[] = [
  ...Array.from({ length: 50 }, (_, index) => ({
    id: `thanh-thuy:${index}`,
    supplierId: "thanh-thuy" as const,
    supplierName: "Thanh Thuỳ",
    kind: "color-code" as const,
    code: `TT${index}`,
    name: `Mã ${index}`,
    thumbnail: "",
    canonicalRoute: `/catalogue/thanh-thuy/melamine/tt${index}/`,
    material: "melamine",
    sourceMaterialType: "melamine",
  })),
  {
    id: "ba-thanh:1",
    supplierId: "ba-thanh",
    supplierName: "Ba Thanh",
    kind: "color-code",
    code: "BT01",
    name: "Ba Thanh 01",
    thumbnail: "",
    canonicalRoute: "/catalogue/ba-thanh/melamine/bt01/",
    material: "melamine",
    sourceMaterialType: "melamine",
    canonicalGroup: "woodgrain",
  },
  {
    id: "ba-thanh:other",
    supplierId: "ba-thanh",
    supplierName: "Ba Thanh",
    kind: "color-code",
    code: "BTOTHER",
    name: "Ba Thanh chưa phân nhóm",
    thumbnail: "",
    canonicalRoute: "/catalogue/ba-thanh/melamine/btother/",
    material: "melamine",
    sourceMaterialType: "melamine",
  },
  {
    id: "thanh-thuy:acrylic",
    supplierId: "thanh-thuy",
    supplierName: "Thanh Thuỳ",
    kind: "color-code",
    code: "AC01",
    name: "Acrylic 01",
    thumbnail: "",
    canonicalRoute: "/catalogue/thanh-thuy/acrylic/ac01/",
    material: "acrylic",
    sourceMaterialType: "acrylic",
  },
];

describe("catalogue SEO landing data", () => {
  it("reuses catalogue filters for supplier and surface and bounds the server-rendered page", () => {
    const data = buildCatalogueLandingData(entries, {
      supplier: "thanh-thuy",
      material: "melamine",
    });

    expect(data.totalCount).toBe(50);
    expect(data.entries).toHaveLength(48);
    expect(data.entries.every((entry) => entry.supplierId === "thanh-thuy" && entry.sourceMaterialType === "melamine")).toBe(true);
    expect(data.initialState).toMatchObject({ supplier: ["thanh-thuy"], material: ["melamine"] });
  });

  it("keeps the full facet counts while applying a supplier-only landing state", () => {
    const data = buildCatalogueLandingData(entries, { supplier: "ba-thanh" });

    expect(data.totalCount).toBe(2);
    expect(data.initialFacets.supplier).toEqual([
      { value: "ba-thanh", count: 2 },
      { value: "thanh-thuy", count: 51 },
    ]);
    expect(data.entries.map((entry) => entry.canonicalRoute)).toContain("/catalogue/ba-thanh/melamine/bt01/");
  });

  it("serializes only the filter engine's supported supplier, material and pattern parameters", () => {
    expect(buildCatalogueFilterHref({ supplier: "ba-thanh", material: "melamine", pattern: "woodgrain" }))
      .toBe("/catalogue/?supplier=ba-thanh&material=melamine&pattern=woodgrain");
  });

  it("filters uncategorized materials through the existing pattern facet", () => {
    const data = buildCatalogueLandingData(entries, {
      supplier: "ba-thanh",
      material: "melamine",
      pattern: "unclassified",
    });

    expect(data.totalCount).toBe(1);
    expect(data.entries[0]?.id).toBe("ba-thanh:other");
    expect(data.initialFacets.pattern).toContainEqual({ value: "unclassified", count: 52 });
  });

  it("keeps the legacy Ba Thanh Khác landing limited to its uncategorized 26 codes", () => {
    const data = buildCatalogueLandingData(getCatalogueListingEntries(), {
      supplier: "ba-thanh",
      material: "melamine",
      pattern: "unclassified",
    });

    expect(data.totalCount).toBe(26);
    expect(data.entries.every((entry) => entry.canonicalGroup === undefined)).toBe(true);
  });
});
