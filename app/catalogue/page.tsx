import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { CatalogueSearchSection } from "@/components/catalog/shared/CatalogueSearchSection";
import { JsonLd } from "@/components/JsonLd";
import { SiteShell } from "@/components/site/SiteShell";
import { PageContainer } from "@/components/ui/PageContainer";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { buildSupplierZaloInquiryUrl } from "@/lib/catalog/inquiry";
import { getSupplierTotals } from "@/lib/catalog/suppliers/search-index";
import { getCatalogueListingEntries } from "@/lib/catalog/listing";
import { deriveCatalogueFacets } from "@/lib/catalog/facets";
import { buildCatalogueBreadcrumbs } from "@/lib/catalog/breadcrumbs";
import {
  createPageMetadata,
  breadcrumbSchema,
  PHONE_DISPLAY,
  PHONE_HREF,
  ZALO_URL,
} from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Mã màu vật liệu",
  description:
    "Tìm nhanh mã màu, tên màu hoặc thương hiệu An Cường, Thanh Thuỳ và Ba Thanh theo bề mặt thực tế.",
  path: "/catalogue/",
});

function supplierCards() {
  const totals = getSupplierTotals();
  return [{
    name: "Thanh Thuỳ",
    logo: "/partners/thanh-thuy-logo.png",
    count: `${totals["thanh-thuy"].colorCodes} mã màu`,
    description:
      "Tra cứu mã bề mặt Thanh Thuỳ theo màu, vân và loại vật liệu.",
    href: "/catalogue/thanh-thuy/",
    action: "Mở mã màu Thanh Thuỳ",
  },
  {
    name: "Ba Thanh",
    logo: "/partners/ba-thanh-logo.png",
    count: `${totals["ba-thanh"].colorCodes} mã màu`,
    description:
      "Tra cứu Melamine và Laminate Ba Thanh theo mã màu/bề mặt thực tế.",
    href: "/catalogue/ba-thanh/",
    action: "Mở mã màu Ba Thanh",
  },
  {
    name: "An Cường",
    logo: "/partners/an-cuong-logo.png",
    count: `${totals["an-cuong"].colorCodes} mã màu`,
    description:
      "Tra cứu Melamine, Laminate, Acrylic, Veneer, PPET/PVC, Mặt Top và mã cạnh An Cường.",
    href: "/catalogue/an-cuong/",
    action: "Mở mã màu An Cường",
  }] as const;
}

export default function SupplierCataloguePage() {
  const suppliers = supplierCards();
  const catalogueCodes = getCatalogueListingEntries();
  const breadcrumbs = buildCatalogueBreadcrumbs({ label: "Mã màu", path: "/catalogue/" });

  return (
    <SiteShell
      headerTone="dark"
      thirdMobileAction={{ href: "#tra-cuu-catalogue", label: "Mã màu" }}
    >
      <JsonLd data={breadcrumbSchema(breadcrumbs.structured)} />
      <CatalogueSearchSection
        entries={catalogueCodes.slice(0, 48)}
        totalCount={catalogueCodes.length}
        initialFacets={deriveCatalogueFacets(catalogueCodes)}
        breadcrumbs={breadcrumbs.visible}
      />

      <section className="section-space bg-white">
        <PageContainer>
          <SectionHeader
            eyebrow="Theo nhà cung cấp"
            title="Mở bảng mã riêng theo nhà cung cấp"
            description="Mỗi nhà cung cấp giữ đúng mã, bề mặt và ảnh nguồn đã xác minh. Catalogue giúp tra mã, không xác nhận tồn kho; khi hỏi hàng, gửi mã cùng cốt ván, quy cách và số lượng cần dùng."
          />
          <div className="mt-9 grid gap-4 lg:grid-cols-3">
            {suppliers.map((supplier) => (
              <Link
                key={supplier.name}
                href={supplier.href}
                className="pressable group flex min-h-[220px] flex-col border border-slate-200 bg-white p-6 hover:border-slate-500 focus-visible:ring-2 focus-visible:ring-slate-950"
              >
                <span className="relative mb-4 block h-11 w-36"><Image src={supplier.logo} alt={`Logo ${supplier.name}`} fill sizes="144px" className="object-contain object-left" /></span>
                <p className="text-xs font-extrabold uppercase tracking-[.16em] text-wood-600">
                  Nhà cung cấp
                </p>
                <h2 className="mt-3 text-2xl font-extrabold text-forest-950">
                  {supplier.name}
                </h2>
                <p className="mt-2 text-sm font-bold text-forest-800">
                  {supplier.count}
                </p>
                <p className="mt-3 text-sm leading-7 text-slate-700">
                  {supplier.description}
                </p>
                <span className="mt-auto inline-flex min-h-11 items-center gap-2 pt-5 text-sm font-extrabold text-forest-950">
                  {supplier.action}{" "}
                  <ArrowRight
                    size={16}
                    className="text-wood-600"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            ))}
          </div>
        </PageContainer>
      </section>

      <section className="border-y border-slate-200 bg-white py-12 lg:py-16">
        <PageContainer className="grid gap-8 lg:grid-cols-[1.15fr_.85fr] lg:items-center">
          <div>
            <p className="eyebrow">Hiểu đúng trước khi đặt</p>
            <h2 className="mt-4 max-w-2xl text-3xl font-extrabold tracking-[-.03em] text-forest-950">
              Mã bề mặt tạo màu và vân; cốt ván quyết định nền vật liệu.
            </h2>
            <p className="mt-4 max-w-2xl leading-7 text-slate-700">
              Một mã Melamine hoặc Laminate chưa tự xác định MDF thường, MDF
              chống ẩm hay MFC. Hãy gửi mã cùng nhu cầu sử dụng để kiểm tra cốt
              ván, quy cách và dịch vụ cắt, dán cạnh hoặc CNC phù hợp.
            </p>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-extrabold text-forest-950">
              <Link
                href="/van-mdf/"
                className="inline-flex min-h-11 items-center hover:text-wood-600"
              >
                Ván MDF
              </Link>
              <Link
                href="/mdf-chong-am/"
                className="inline-flex min-h-11 items-center hover:text-wood-600"
              >
                MDF chống ẩm
              </Link>
              <Link
                href="/gia-cong-cnc/"
                className="inline-flex min-h-11 items-center hover:text-wood-600"
              >
                Dịch vụ CNC
              </Link>
            </div>
          </div>
          <div className="border border-forest-900/10 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-extrabold text-forest-950">
              Chưa chắc nên chọn mã màu nào?
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              Gửi mã đang có hoặc ảnh tham khảo để Tùng Phát hỗ trợ đối chiếu
              trước khi báo giá.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <a
                href={buildSupplierZaloInquiryUrl(
                  ZALO_URL,
                  "Thanh Thuỳ, Ba Thanh hoặc An Cường",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="pressable inline-flex min-h-12 items-center justify-center gap-2 bg-wood-500 px-4 text-sm font-extrabold text-white hover:bg-wood-600"
              >
                <MessageCircle size={17} aria-hidden="true" />
                Nhắn Zalo tư vấn
              </a>
              <a
                href={PHONE_HREF}
                className="pressable inline-flex min-h-12 items-center justify-center gap-2 border border-forest-900/20 bg-white px-4 text-sm font-extrabold text-forest-950 hover:border-wood-500"
              >
                <Phone size={17} aria-hidden="true" />
                {PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </PageContainer>
      </section>
    </SiteShell>
  );
}
