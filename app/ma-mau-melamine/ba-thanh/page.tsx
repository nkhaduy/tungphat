import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { CatalogueSearchSection } from "@/components/catalog/shared/CatalogueSearchSection";
import { CatalogueLandingSupport } from "@/components/catalog/shared/CatalogueLandingSupport";
import { SiteShell } from "@/components/site/SiteShell";
import { buildCatalogueBreadcrumbs } from "@/lib/catalog/breadcrumbs";
import { buildCatalogueLandingData } from "@/lib/catalog/landing";
import { getCatalogueListingEntries } from "@/lib/catalog/listing";
import { breadcrumbSchema, createPageMetadata } from "@/lib/seo";

const canonicalPath = "/catalogue/ba-thanh/melamine/";

export const metadata: Metadata = createPageMetadata({
  title: "Mã màu Melamine Ba Thanh – Bảng màu và tra mã nhanh",
  description: "Tra cứu bảng màu Melamine Ba Thanh theo mã, nhóm bề mặt và bộ lọc catalogue. Gửi mã cho Tùng Phát kiểm tra quy cách và dịch vụ gia công.",
  path: canonicalPath,
  noIndex: true,
  followWhenNoIndex: true,
});

export default function BaThanhMelamineHubPage() {
  const allEntries = getCatalogueListingEntries();
  const data = buildCatalogueLandingData(allEntries, { supplier: "ba-thanh", material: "melamine" });
  const breadcrumbs = buildCatalogueBreadcrumbs({ label: "Mã màu Melamine Ba Thanh", path: canonicalPath });

  return (
    <SiteShell headerTone="dark" thirdMobileAction={{ href: "#tra-cuu-catalogue", label: "Mã màu" }}>
      <JsonLd data={breadcrumbSchema(breadcrumbs.structured)} />
      <CatalogueSearchSection
        entries={data.entries}
        totalCount={allEntries.length}
        initialFacets={data.initialFacets}
        initialState={data.initialState}
        initialResultCount={data.totalCount}
        title="Mã màu Melamine Ba Thanh"
        breadcrumbs={breadcrumbs.visible}
      />
      <CatalogueLandingSupport supplierName="Ba Thanh" />
    </SiteShell>
  );
}
