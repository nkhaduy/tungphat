import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { CatalogueSearchSection } from "@/components/catalog/shared/CatalogueSearchSection";
import { buildCatalogueBreadcrumbs } from "@/lib/catalog/breadcrumbs";
import { buildCatalogueLandingData } from "@/lib/catalog/landing";
import { getCatalogueListingEntries } from "@/lib/catalog/listing";

describe("server-rendered catalogue landing experience", () => {
  it("renders the shared Catalogue UI with supplier and surface filters already selected", () => {
    const allEntries = getCatalogueListingEntries();
    const data = buildCatalogueLandingData(allEntries, { supplier: "ba-thanh", material: "melamine" });
    const breadcrumbs = buildCatalogueBreadcrumbs({ label: "Mã màu Melamine Ba Thanh", path: "/catalogue/ba-thanh/melamine/" });
    const html = renderToStaticMarkup(createElement(CatalogueSearchSection, {
      entries: data.entries,
      totalCount: allEntries.length,
      initialFacets: data.initialFacets,
      initialState: data.initialState,
      initialResultCount: data.totalCount,
      title: "Mã màu Melamine Ba Thanh",
      breadcrumbs: breadcrumbs.visible,
    }));

    expect(html).toContain("Mã màu Melamine Ba Thanh");
    expect(html).toContain('aria-label="Breadcrumb"');
    expect(html).toContain('aria-label="Kết quả mã màu"');
    expect(html).toContain(`${data.totalCount.toLocaleString("vi-VN")} mã màu`);
    expect(html).toContain("/catalogue/ba-thanh/melamine/");
    expect(html).not.toContain("/ma-mau-melamine/ba-thanh/");
  });
});
