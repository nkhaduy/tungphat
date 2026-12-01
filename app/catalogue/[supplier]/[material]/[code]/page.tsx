import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PageContainer } from "@/components/ui/PageContainer";
import { buildSupplierZaloInquiryUrl } from "@/lib/catalog/inquiry";
import { getPublicColorCode, getPublicColorCodeRelatedCodes, getPublicColorCodes } from "@/lib/catalog/color-codes/public";
import { buildCatalogueCodeSeo } from "@/lib/catalog/code-seo";
import { supplierDefinitions } from "@/lib/catalog/core/registry";
import { breadcrumbSchema, createPageMetadata, ZALO_URL } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { SiteShell } from "@/components/site/SiteShell";
import { SupplierMediaGallery } from "@/components/catalog/SupplierMediaGallery";
import { SupplierBrandLogo } from "@/components/catalog/SupplierBrandLogo";
import Image from "next/image";
import { TrackedLink } from "@/components/TrackedLink";
import { getResponsiveCatalogueSrcSet } from "@/lib/catalog/responsive-media";

type RouteProps = { params: Promise<{ supplier: string; material: string; code: string }> };
const imagePriority = ["swatch", "fullsheet", "actual-photo", "product", "application"] as const;

export function generateStaticParams() {
  return getPublicColorCodes().map((record) => ({ supplier: record.supplier, material: record.materialType, code: record.slug }));
}

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const { supplier, material, code } = await params;
  const record = getPublicColorCode(supplier, material, code);
  if (!record) return {};
  const supplierName = supplierDefinitions.find((item) => item.id === supplier)?.displayName ?? supplier;
  const seo = buildCatalogueCodeSeo(record, { supplierName });
  return createPageMetadata({ title: seo.title, description: seo.description, path: record.canonicalRoute, noIndex: !seo.indexable, followWhenNoIndex: true });
}

export default async function SupplierColorCodeRoute({ params }: RouteProps) {
  const { supplier, material, code } = await params;
  const record = getPublicColorCode(supplier, material, code);
  if (!record) notFound();
  const supplierName = supplierDefinitions.find((item) => item.id === record.supplier)?.displayName ?? record.supplier;
  const seo = buildCatalogueCodeSeo(record, { supplierName });
  const materialLabel = seo.materialLabel;
  const relatedCodes = seo.indexable ? getPublicColorCodeRelatedCodes(record) : [];
  const images = imagePriority.flatMap((role) => record.images.filter((image) => image.role === role && image.localPath));
  const galleryImages = images.map((image) => ({
    src: image.localPath!,
    thumbnailSrc: image.thumbnailSrc,
    originalUrl: image.originalUrl,
    alt: seo.imageAlt,
    width: image.width,
    height: image.height,
    srcSet: getResponsiveCatalogueSrcSet(image.localPath!),
  }));
  const specs = [
    { label: "Bề mặt", value: record.surfaceEffect || materialLabel },
    { label: "Loại vân", value: record.patternType },
    { label: "Bộ sưu tập", value: record.collection },
  ].filter((item, index, all) => item.value?.trim() && all.findIndex((other) => other.value?.trim().toLocaleLowerCase() === item.value?.trim().toLocaleLowerCase()) === index);
  const path = record.canonicalRoute;
  return <SiteShell>
    <JsonLd data={[
      breadcrumbSchema([{ name: "Trang chủ", path: "/" }, { name: "Mã màu", path: "/catalogue/" }, { name: supplierName, path: `/catalogue/${record.supplier}/` }, { name: materialLabel, path: `/catalogue/${record.supplier}/${material}/` }, { name: record.codeRaw, path }]),
    ]} />
    <section className="border-b border-forest-900/10 bg-[#f7f8f5] pb-8 pt-[calc(1.5rem+4.5rem)] sm:pb-10 sm:pt-[calc(2rem+4.5rem)] lg:pb-14 lg:pt-[calc(2.5rem+4.5rem)]">
      <PageContainer>
        <Breadcrumbs items={[{ label: "Trang chủ", href: "/" }, { label: "Mã màu", href: "/catalogue/" }, { label: supplierName, href: `/catalogue/${record.supplier}/` }, { label: materialLabel, href: `/catalogue/${record.supplier}/${material}/` }, { label: record.codeRaw }]} />
        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(320px,.9fr)] lg:items-start lg:gap-10">
          <div className="min-w-0"><SupplierMediaGallery images={galleryImages} /></div>
          <div className="min-w-0 bg-white p-5 sm:p-7">
            <div className="flex items-start justify-between gap-4 sm:gap-6">
              <h1 className="min-w-0 break-words text-[1.7rem] font-bold leading-tight tracking-[-.025em] text-forest-950 sm:text-3xl" translate="no">{seo.h1}</h1>
              <SupplierBrandLogo supplierId={record.supplier} variant="detail" />
            </div>
            {specs.length ? <dl className="mt-7 divide-y divide-slate-200/80 border-y border-slate-200/80 text-sm">
              {specs.map(({ label, value }) => <div key={label} className="grid grid-cols-[minmax(6rem,.7fr)_minmax(0,1.3fr)] gap-4 py-3.5">
                <dt className="font-medium text-slate-500">{label}</dt>
                <dd className="font-semibold text-forest-950">{value}</dd>
              </div>)}
            </dl> : null}
            <TrackedLink href={buildSupplierZaloInquiryUrl(ZALO_URL, supplierName, record.codeRaw)} target="_blank" rel="noopener noreferrer" eventName="request_quote" eventProperties={{ location: "catalogue_code_detail", channel: "zalo" }} className="mt-7 inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-md bg-wood-500 px-5 text-sm font-bold text-white transition-colors duration-180 hover:bg-wood-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-wood-600">
              <Image src="/images/zalo-contact.png" alt="" width={25} height={25} sizes="25px" className="h-[25px] w-[25px] rounded-full object-contain" aria-hidden="true" />
              Liên hệ Zalo
            </TrackedLink>
          </div>
        </div>
        {relatedCodes.length ? <section className="mt-8 border-t border-forest-900/10 pt-6" aria-labelledby="related-codes-heading"><h2 id="related-codes-heading" className="text-xl font-extrabold text-forest-950">Mã cùng tên {record.colorFamily}</h2><p className="mt-2 text-sm leading-6 text-slate-700">Các mã dưới đây cùng thuộc nhóm {record.colorFamily} trong catalogue {supplierName}.</p><div className="mt-4 flex flex-wrap gap-2">{relatedCodes.map((related) => <Link key={related.id} href={related.canonicalRoute} className="pressable inline-flex min-h-11 items-center border border-forest-900/15 bg-white px-4 text-sm font-bold text-forest-950 hover:border-wood-500" translate="no">{related.displayName ?? related.codeRaw}</Link>)}</div></section> : null}
      </PageContainer>
    </section>
  </SiteShell>;
}
