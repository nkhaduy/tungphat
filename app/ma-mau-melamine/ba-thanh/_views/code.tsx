import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { SupplierMediaGallery } from "@/components/catalog/SupplierMediaGallery";
import { SupplierBrandLogo } from "@/components/catalog/SupplierBrandLogo";
import { getBaThanhCode, getBaThanhCodes } from "@/lib/catalog/ba-thanh";
import { buildBaThanhCodeMetadata, buildBaThanhProductSchema } from "@/lib/catalog/ba-thanh-seo";
import { absoluteUrl, ZALO_URL } from "@/lib/seo";
import { buildSupplierZaloInquiryUrl } from "@/lib/catalog/inquiry";
import { TrackedLink } from "@/components/TrackedLink";
import { getResponsiveCatalogueSrcSet } from "@/lib/catalog/responsive-media";

type RouteProps = { params: Promise<{ code: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getBaThanhCodes().map((record) => ({ code: record.slug }));
}

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const { code } = await params;
  const record = getBaThanhCode(code);
  return record ? buildBaThanhCodeMetadata(record) : {};
}

export default async function BaThanhCodePage({ params }: RouteProps) {
  const { code } = await params;
  const record = getBaThanhCode(code);
  if (!record) notFound();
  const related = getBaThanhCodes().filter((item) => item.category === record.category && item.slug !== record.slug).slice(0, 6);
  const galleryImages = record.images.map((image) => ({ ...image, srcSet: getResponsiveCatalogueSrcSet(image.src) }));
  const productSchema = buildBaThanhProductSchema(record);
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Trang chủ", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Bảng mã Melamine Ba Thanh", item: absoluteUrl("/ma-mau-melamine/ba-thanh/") },
      { "@type": "ListItem", position: 3, name: record.patternGroup || record.category, item: absoluteUrl(`/ma-mau-melamine/ba-thanh/${record.category}/`) },
      { "@type": "ListItem", position: 4, name: record.displayName },
    ],
  };
  return (
    <>
      <JsonLd data={[productSchema, breadcrumbSchema]} />
      <section className="bg-[#f7f8f5] pb-12 pt-[calc(1.5rem+4.5rem)] lg:pb-16 lg:pt-[calc(2.5rem+4.5rem)]">
        <div className="container-shell">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-slate-600">
            <Link href="/" className="min-h-11 content-center hover:text-forest-950">Trang chủ</Link><span aria-hidden="true">/</span>
            <Link href="/ma-mau-melamine/ba-thanh/" className="min-h-11 content-center hover:text-forest-950">Bảng mã Melamine Ba Thanh</Link><span aria-hidden="true">/</span>
            <Link href={`/ma-mau-melamine/ba-thanh/${record.category}/`} className="min-h-11 content-center hover:text-forest-950">{record.patternGroup || record.category}</Link><span aria-hidden="true">/</span>
            <span className="text-forest-950" aria-current="page">{record.displayName}</span>
          </nav>
          <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(320px,.9fr)] lg:items-start lg:gap-10">
            <div className="min-w-0"><SupplierMediaGallery images={galleryImages} /></div>
            <div className="min-w-0 bg-white p-5 sm:p-7">
              <div className="flex items-start justify-between gap-4 sm:gap-6">
                <h1 className="min-w-0 break-words text-[1.7rem] font-bold leading-tight tracking-[-.025em] text-forest-950 sm:text-3xl">{record.displayName}</h1>
                <SupplierBrandLogo supplierId="ba-thanh" variant="detail" />
              </div>
              <dl className="mt-7 divide-y divide-slate-200/80 border-y border-slate-200/80 text-sm">
                <div className="grid grid-cols-[minmax(6rem,.7fr)_minmax(0,1.3fr)] gap-4 py-3.5"><dt className="font-medium text-slate-500">Bề mặt</dt><dd className="font-semibold text-forest-950">Melamine</dd></div>
                {(record.patternGroup || record.category) ? <div className="grid grid-cols-[minmax(6rem,.7fr)_minmax(0,1.3fr)] gap-4 py-3.5"><dt className="font-medium text-slate-500">Nhóm vân</dt><dd className="font-semibold text-forest-950">{record.patternGroup || record.category}</dd></div> : null}
                {record.dimensions?.length ? <div className="grid grid-cols-[minmax(6rem,.7fr)_minmax(0,1.3fr)] gap-4 py-3.5"><dt className="font-medium text-slate-500">Quy cách</dt><dd className="font-semibold text-forest-950">{record.dimensions.map((item) => item.raw).join(", ")}</dd></div> : null}
              </dl>
              <TrackedLink href={buildSupplierZaloInquiryUrl(ZALO_URL, "Ba Thanh", record.displayName)} target="_blank" rel="noopener noreferrer" eventName="request_quote" eventProperties={{ location: "legacy_catalogue_code_detail", channel: "zalo" }} className="mt-7 inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-md bg-wood-500 px-5 text-sm font-bold text-white transition-colors duration-180 hover:bg-wood-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-wood-600">
                <Image src="/images/zalo-contact.png" alt="" width={25} height={25} sizes="25px" className="h-[25px] w-[25px] rounded-full object-contain" aria-hidden="true" />Liên hệ Zalo
              </TrackedLink>
              {record.editorialDescription ? <p className="mt-7 text-sm leading-7 text-slate-700">{record.editorialDescription}</p> : null}
              {record.applications?.length ? <div className="mt-7"><h2 className="text-lg font-bold text-forest-950">Ứng dụng tham khảo</h2><ul className="mt-3 grid gap-2">{record.applications.map((item) => <li key={item} className="flex gap-3 text-sm leading-6 text-slate-700"><Check size={17} className="mt-1 shrink-0 text-wood-600" aria-hidden="true" />{item}</li>)}</ul></div> : null}
            </div>
          </div>
          {related.length ? <section className="mt-10 border-t border-forest-900/10 pt-7"><div className="flex items-end justify-between gap-4"><div><h2 className="text-xl font-bold text-forest-950">Mã liên quan để đối chiếu</h2></div><Link href={`/ma-mau-melamine/ba-thanh/${record.category}/`} className="hidden items-center gap-2 text-sm font-bold text-forest-950 sm:inline-flex">Xem cả nhóm <ArrowRight size={16} aria-hidden="true" /></Link></div><div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">{related.map((item) => <Link key={item.slug} href={`/ma-mau-melamine/ba-thanh/${item.slug}/`} className="rounded-md border border-forest-900/12 bg-white p-4 text-center text-sm font-semibold text-forest-950 transition-colors duration-150 hover:border-wood-500/60">{item.displayName}</Link>)}</div></section> : null}
        </div>
      </section>
    </>
  );
}
