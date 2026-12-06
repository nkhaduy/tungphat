import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { CatalogueSearchSection } from "@/components/catalog/shared/CatalogueSearchSection";
import { CatalogueLandingSupport } from "@/components/catalog/shared/CatalogueLandingSupport";
import { SiteShell } from "@/components/site/SiteShell";
import { buildCatalogueBreadcrumbs } from "@/lib/catalog/breadcrumbs";
import { buildCatalogueLandingData } from "@/lib/catalog/landing";
import { getPublicColorCodeMaterials } from "@/lib/catalog/color-codes/public";
import type { SupplierColorMaterialType } from "@/lib/catalog/color-codes/types";
import { supplierDefinitions } from "@/lib/catalog/core/registry";
import { getCatalogueListingEntries } from "@/lib/catalog/listing";
import { humanizeCatalogLabel } from "@/lib/catalog/ui";
import { breadcrumbSchema, createPageMetadata } from "@/lib/seo";

type RouteProps = { params: Promise<{ supplier: string; material: string }> };

export function generateStaticParams() {
  return supplierDefinitions.flatMap((supplier) =>
    getPublicColorCodeMaterials(supplier.id).map((material) => ({ supplier: supplier.id, material })),
  );
}

async function getLanding(params: RouteProps["params"]) {
  const { supplier: supplierId, material } = await params;
  const supplier = supplierDefinitions.find((item) => item.id === supplierId);
  if (
    !supplier ||
    !getPublicColorCodeMaterials(supplier.id).includes(material as SupplierColorMaterialType)
  ) return null;
  const allEntries = getCatalogueListingEntries();
  const data = buildCatalogueLandingData(allEntries, { supplier: supplier.id, material });
  if (!data.totalCount) return null;
  return { supplier, material, allEntries, data };
}

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const landing = await getLanding(params);
  if (!landing) return {};
  const materialLabel = humanizeCatalogLabel(landing.material);
  const path = `/catalogue/${landing.supplier.id}/${landing.material}/`;
  return createPageMetadata({
    title: `Mã màu ${materialLabel} ${landing.supplier.displayName}`,
    description: `Tra cứu mã màu ${materialLabel} của ${landing.supplier.displayName}.`,
    path,
  });
}

export default async function SupplierMaterialRoute({ params }: RouteProps) {
  const landing = await getLanding(params);
  if (!landing) notFound();
  const materialLabel = humanizeCatalogLabel(landing.material);
  const path = `/catalogue/${landing.supplier.id}/${landing.material}/`;
  const currentLabel = `Mã màu ${materialLabel} · ${landing.supplier.displayName}`;
  const breadcrumbs = buildCatalogueBreadcrumbs({ label: currentLabel, path });

  return (
    <SiteShell headerTone="dark" thirdMobileAction={{ href: "#tra-cuu-catalogue", label: "Mã màu" }}>
      <JsonLd data={breadcrumbSchema(breadcrumbs.structured)} />
      <CatalogueSearchSection
        entries={landing.data.entries}
        totalCount={landing.allEntries.length}
        initialFacets={landing.data.initialFacets}
        initialState={landing.data.initialState}
        initialResultCount={landing.data.totalCount}
        title={currentLabel}
        breadcrumbs={breadcrumbs.visible}
      />
      <CatalogueLandingSupport supplierName={landing.supplier.displayName} />
    </SiteShell>
  );
}
