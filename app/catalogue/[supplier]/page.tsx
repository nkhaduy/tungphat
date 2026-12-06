import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { CatalogueSearchSection } from "@/components/catalog/shared/CatalogueSearchSection";
import { CatalogueLandingSupport } from "@/components/catalog/shared/CatalogueLandingSupport";
import { SiteShell } from "@/components/site/SiteShell";
import { buildCatalogueBreadcrumbs } from "@/lib/catalog/breadcrumbs";
import { buildCatalogueLandingData } from "@/lib/catalog/landing";
import { supplierDefinitions } from "@/lib/catalog/core/registry";
import { getCatalogueListingEntries } from "@/lib/catalog/listing";
import { breadcrumbSchema, createPageMetadata } from "@/lib/seo";

type RouteProps = { params: Promise<{ supplier: string }> };

export function generateStaticParams() {
  return supplierDefinitions.map(({ id }) => ({ supplier: id }));
}

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const { supplier: supplierId } = await params;
  const supplier = supplierDefinitions.find((item) => item.id === supplierId);
  if (!supplier) return {};
  return createPageMetadata({
    title: `Mã màu ${supplier.displayName}`,
    description: `Tra cứu mã màu và mã bề mặt ${supplier.displayName} đã xác minh tại Tùng Phát.`,
    path: supplier.cataloguePath,
  });
}

export default async function CatalogueRoute({ params }: RouteProps) {
  const { supplier: supplierId } = await params;
  const supplier = supplierDefinitions.find((item) => item.id === supplierId);
  if (!supplier) notFound();

  const allEntries = getCatalogueListingEntries();
  const data = buildCatalogueLandingData(allEntries, { supplier: supplier.id });
  const breadcrumbs = buildCatalogueBreadcrumbs({ label: supplier.displayName, path: supplier.cataloguePath });

  return (
    <SiteShell headerTone="dark" thirdMobileAction={{ href: "#tra-cuu-catalogue", label: "Mã màu" }}>
      <JsonLd data={breadcrumbSchema(breadcrumbs.structured)} />
      <CatalogueSearchSection
        entries={data.entries}
        totalCount={allEntries.length}
        initialFacets={data.initialFacets}
        initialState={data.initialState}
        initialResultCount={data.totalCount}
        title={`Mã màu ${supplier.displayName}`}
        breadcrumbs={breadcrumbs.visible}
      />
      <CatalogueLandingSupport supplierName={supplier.displayName} />
    </SiteShell>
  );
}
