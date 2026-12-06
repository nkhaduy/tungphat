import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { CatalogueSearchSection } from "@/components/catalog/shared/CatalogueSearchSection";
import { CatalogueLandingSupport } from "@/components/catalog/shared/CatalogueLandingSupport";
import { SiteShell } from "@/components/site/SiteShell";
import { buildCatalogueBreadcrumbs } from "@/lib/catalog/breadcrumbs";
import { buildCatalogueLandingData } from "@/lib/catalog/landing";
import { getBaThanhCategory } from "@/lib/catalog/ba-thanh";
import { getCatalogueListingEntries } from "@/lib/catalog/listing";
import { breadcrumbSchema, createPageMetadata } from "@/lib/seo";

type RouteProps = { params: Promise<{ category: string }> };
const canonicalPath = "/catalogue/ba-thanh/melamine/";
const categoryPatterns = {
  "van-go": "woodgrain",
  "don-sac": "solid",
  "van-da": "stone-material",
  "van-vai": "textile-leather-rattan",
  khac: "unclassified",
} as const;

export const dynamicParams = false;

export function generateStaticParams() {
  return ["van-go", "don-sac", "van-da", "van-vai", "khac"].map((category) => ({ category }));
}

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getBaThanhCategory(slug);
  if (!category) return {};
  return createPageMetadata({
    title: `Mã Melamine Ba Thanh ${category.label} – Bảng màu và ứng dụng`,
    description: `${category.intro} Tra cứu ${category.count} mã và gửi yêu cầu cho Tùng Phát kiểm tra quy cách.`,
    path: canonicalPath,
    noIndex: true,
    followWhenNoIndex: true,
  });
}

export default async function BaThanhCategoryPage({ params }: RouteProps) {
  const { category: slug } = await params;
  const category = getBaThanhCategory(slug);
  if (!category) notFound();

  const allEntries = getCatalogueListingEntries();
  const selection = {
    supplier: "ba-thanh" as const,
    material: "melamine",
    pattern: categoryPatterns[category.slug as keyof typeof categoryPatterns],
  };
  const data = buildCatalogueLandingData(allEntries, selection);
  const currentLabel = categoryPatterns[category.slug as keyof typeof categoryPatterns]
    ? `Mã màu Melamine Ba Thanh · ${category.label}`
    : "Mã màu Melamine Ba Thanh";
  const breadcrumbs = buildCatalogueBreadcrumbs({ label: currentLabel, path: canonicalPath });

  return (
    <SiteShell headerTone="dark" thirdMobileAction={{ href: "#tra-cuu-catalogue", label: "Mã màu" }}>
      <JsonLd data={breadcrumbSchema(breadcrumbs.structured)} />
      <CatalogueSearchSection
        entries={data.entries}
        totalCount={allEntries.length}
        initialFacets={data.initialFacets}
        initialState={data.initialState}
        initialResultCount={data.totalCount}
        title={currentLabel}
        breadcrumbs={breadcrumbs.visible}
      />
      <CatalogueLandingSupport supplierName="Ba Thanh" />
    </SiteShell>
  );
}
