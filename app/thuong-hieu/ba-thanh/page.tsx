import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink, MapPin, MessageCircle } from "lucide-react";
import { SiteShell } from "@/components/site/SiteShell";
import { JsonLd } from "@/components/JsonLd";
import { MaterialDisclaimer } from "@/components/catalog/MaterialDisclaimer";
import { ProductInquiryCTA } from "@/components/catalog/ProductInquiryCTA";
import { baThanhCategories, getBaThanhCodes } from "@/lib/catalog/ba-thanh";
import { getSupplierTotals } from "@/lib/catalog/suppliers/search-index";
import { buildCatalogueFilterHref } from "@/lib/catalog/landing";
import { absoluteUrl, createPageMetadata, ZALO_URL } from "@/lib/seo";
import { locations } from "@/lib/locations";

const categoryPatterns = {
  "van-go": "woodgrain",
  "don-sac": "solid",
  "van-da": "stone-material",
  "van-vai": "textile-leather-rattan",
  khac: "unclassified",
} as const;

function categoryCatalogueHref(slug: string) {
  const pattern = categoryPatterns[slug as keyof typeof categoryPatterns];
  return buildCatalogueFilterHref({ supplier: "ba-thanh", material: "melamine", pattern });
}

const supplierGroups = [
  ["MDF thường", "/san-pham/mdf-hdf"],
  ["HDF", "/san-pham/mdf-hdf"],
  ["MDF chống ẩm LMR / MMR / HMR", "/san-pham/lmr-mmr-hmr"],
  ["Okal / MFC", "/san-pham/okal-mfc"],
  ["Plywood", "/san-pham/van-ep-plywood"],
  ["Plywood Melamine", "/san-pham/plywood-phu-melamine"],
  ["Melamine", "/catalogue/fullsize"],
  ["Laminate Way", "/catalogue/laminate-way"],
  ["Veneer", "/san-pham/veneer"],
  ["Gỗ ghép", "/san-pham/go-ghep"],
  ["Ván nhựa PVC", "/san-pham/van-nhua"],
  ["Ván sàn Dongwha", "/san-pham/van-san"],
  ["Chỉ cạnh PVC", "/san-pham/san-pham-ho-tro"],
  ["Keo dán cạnh", "/san-pham/san-pham-ho-tro"],
] as const;

export const metadata: Metadata = createPageMetadata({
  title: "Ba Thanh – Catalogue Melamine và dịch vụ gia công",
  description:
    "Tra cứu mã Melamine Ba Thanh tại Tùng Phát, gửi mã để kiểm tra quy cách và kết nối dịch vụ cắt ván, dán cạnh, CNC tại TP.HCM.",
  path: "/thuong-hieu/ba-thanh/",
});

const brandSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Ba Thanh tại Tùng Phát",
  url: absoluteUrl("/thuong-hieu/ba-thanh/"),
  about: { "@type": "Brand", name: "Ba Thanh" },
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Trang chủ",
        item: absoluteUrl("/"),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Thương hiệu",
        item: absoluteUrl("/thuong-hieu/ba-thanh/"),
      },
      { "@type": "ListItem", position: 3, name: "Ba Thanh" },
    ],
  },
};

export default function BaThanhBrandPage() {
  const verifiedMelamineCodes = getBaThanhCodes().length;
  return (
    <SiteShell headerTone="dark">
      <JsonLd data={brandSchema} />
      <div className="bg-[#fbfcf9]">
        <section className="relative overflow-hidden bg-forest-950 pb-16 pt-[calc(4rem+4.5rem)] text-white lg:pb-24 lg:pt-[calc(6rem+4.5rem)]">
          <div className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full border border-wood-500/30 bg-wood-500/10" />
          <div className="pointer-events-none absolute bottom-0 left-0 h-40 w-[42%] bg-[linear-gradient(90deg,rgba(184,77,0,.24),transparent)]" />
          <div className="container-shell relative">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-sm text-white/65"
            >
              <Link
                href="/"
                className="min-h-11 content-center hover:text-white"
              >
                Trang chủ
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-white" aria-current="page">
                Thương hiệu Ba Thanh
              </span>
            </nav>
            <div className="mt-12 max-w-4xl">
              <p className="eyebrow eyebrow-on-dark">
                MÃ MELAMINE BA THANH
              </p>
              <h1 className="mt-5 max-w-3xl text-balance font-display text-4xl font-extrabold leading-[1.1] tracking-[-.04em] sm:text-5xl lg:text-7xl">
                Ba Thanh: tra mã trước khi chọn ván.
              </h1>
              <p className="mt-6 max-w-2xl text-pretty text-base leading-8 text-white/72 sm:text-lg">
                Chọn nhóm vân gỗ, đơn sắc, vân đá hoặc vân vải trong bảng mã
                Melamine Ba Thanh. Khi đã có mã, gửi kèm cốt ván, kích thước,
                số lượng và file nếu cần cắt hoặc CNC.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/catalogue/ba-thanh/melamine/"
                  className="inline-flex min-h-13 items-center justify-center gap-2 bg-wood-700 px-6 text-sm font-extrabold text-white transition-[transform,background-color] duration-[180ms] ease-out hover:-translate-y-0.5 hover:bg-wood-800 active:scale-[.97]"
                >
                  Mở bảng mã Melamine{" "}
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
                <a
                  href={ZALO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-13 items-center justify-center gap-2 border border-white/25 px-6 text-sm font-extrabold text-white transition-colors hover:border-white"
                >
                  <MessageCircle size={17} aria-hidden="true" /> Gửi mã qua Zalo
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-slate-200 bg-white py-14 lg:py-20">
          <div className="container-shell">
            <p className="text-xs font-bold uppercase tracking-[.15em] text-slate-500">Danh mục nguồn Ba Thanh</p>
            <h2 className="mt-3 max-w-3xl font-display text-3xl font-extrabold tracking-[-.035em] text-slate-950">Các dòng ván, bề mặt và vật tư để tham khảo</h2>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-700">Đây là các nhóm trên website Ba Thanh. Liên kết mở nguồn nhà cung cấp để xem thông tin dòng hàng; nếu muốn mua tại Tùng Phát, gửi tên nhóm, mã hoặc quy cách để kiểm tra trước.</p>
            <div className="mt-8 grid gap-x-6 sm:grid-cols-2 lg:grid-cols-3">
              {supplierGroups.map(([name, path]) => (
                <a key={name} href={`https://www.bathanhtaybac.com${path}`} target="_blank" rel="noopener noreferrer" className="flex min-h-14 items-center justify-between gap-3 border-t border-slate-200 py-3 text-sm font-bold text-slate-950 hover:text-slate-600">
                  {name}<ExternalLink size={15} className="shrink-0" aria-hidden="true" />
                </a>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-bold"><Link href="/catalogue/ba-thanh/melamine/" className="min-h-11 content-center underline underline-offset-4">Tra mã Melamine tại Tùng Phát</Link><Link href="/catalogue/ba-thanh/laminate/" className="min-h-11 content-center underline underline-offset-4">Tra mã Laminate tại Tùng Phát</Link></div>
          </div>
        </section>

        <section className="border-b border-forest-900/10 bg-[#f4f6f1] py-7">
          <div className="container-shell grid gap-5 sm:grid-cols-3">
            <div>
              <p className="text-3xl font-extrabold text-forest-950">{verifiedMelamineCodes}</p>
              <p className="mt-1 text-xs font-bold uppercase tracking-[.14em] text-slate-500">
                mã trong bảng tra cứu
              </p>
            </div>
            <div>
              <p className="text-3xl font-extrabold text-forest-950">{baThanhCategories.length}</p>
              <p className="mt-1 text-xs font-bold uppercase tracking-[.14em] text-slate-500">
                nhóm bề mặt
              </p>
            </div>
            <div>
              <p className="text-3xl font-extrabold text-forest-950">1</p>
              <p className="mt-1 text-xs font-bold uppercase tracking-[.14em] text-slate-500">
                bước gửi mã
              </p>
            </div>
          </div>
          <p className="container-shell mt-5 text-xs leading-6 text-slate-600">Trang này đếm riêng mã Melamine. Catalogue Ba Thanh có {getSupplierTotals()["ba-thanh"].colorCodes} mã bề mặt gồm các nhóm khác; số liệu lấy từ chỉ mục tra cứu, không phải tồn kho.</p>
        </section>

        <section className="py-16 lg:py-24">
          <div className="container-shell">
            <div className="max-w-3xl">
              <p className="eyebrow">ĐI THẲNG VÀO NHU CẦU</p>
              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-[-.035em] text-forest-950 sm:text-5xl">
                Chọn nhóm bề mặt, sau đó gửi mã.
              </h2>
              <p className="mt-5 leading-7 text-slate-600">
                Bảng mã giúp bạn đi thẳng vào nhóm vân đang tìm thay vì lục lại
                từng catalogue. Ảnh dùng để xem nhanh; màu thực tế nên xem trên
                mẫu hoặc catalogue trước khi chốt.
              </p>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {baThanhCategories.map((category, index) => (
                <Link
                  key={category.slug}
                  href={categoryCatalogueHref(category.slug)}
                  className="group relative overflow-hidden border border-forest-900/12 bg-white p-6 transition-[transform,border-color,box-shadow] duration-[180ms] ease-out hover:-translate-y-1 hover:border-wood-500/60 hover:shadow-[0_16px_34px_rgba(7,59,40,.09)]"
                >
                  <span className="text-xs font-extrabold text-wood-600">
                    0{index + 1}
                  </span>
                  <h3 className="mt-8 text-xl font-extrabold text-forest-950">
                    {category.label}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {category.count} mã để tra cứu theo nhóm.
                  </p>
                  <ArrowRight
                    size={18}
                    className="mt-8 text-wood-600 transition-transform duration-[180ms] ease-out group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-forest-950 py-16 text-white lg:py-24">
          <div className="container-shell grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:items-start">
            <div>
              <p className="eyebrow eyebrow-on-dark">CÁCH ĐẶT HÀNG THEO MÃ</p>
              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-[-.035em] sm:text-5xl">
                Gửi đủ thông tin để hỏi đúng mã và quy cách.
              </h2>
              <p className="mt-5 leading-7 text-white/70">
                Gửi mã hiển thị, loại cốt ván, kích thước cắt, độ dày, số lượng
                và file CNC nếu có. Tin nhắn càng rõ, phần vật liệu và gia công
                càng dễ trao đổi.
              </p>
            </div>
            <ol className="grid gap-3 sm:grid-cols-2">
              {[
                "Chọn mã trong bảng màu",
                "Nêu cốt MDF, MDF chống ẩm hoặc MFC",
                "Gửi kích thước và số lượng",
                "Nêu phần cắt, dán cạnh hoặc CNC",
              ].map((step, index) => (
                <li
                  key={step}
                  className="flex gap-4 border border-white/12 bg-white/[.04] p-5"
                >
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-wood-500 text-sm font-extrabold">
                    {index + 1}
                  </span>
                  <span className="pt-1 text-sm font-bold leading-6 text-white/85">
                    {step}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="py-16 lg:py-24">
          <div className="container-shell">
            <div className="max-w-3xl">
              <p className="eyebrow">TỪ MÃ ĐẾN TẤM VÁN</p>
              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-[-.035em] text-forest-950 sm:text-5xl">
                Từ mã màu đến tấm ván cần làm.
              </h2>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {[
                [
                  "Ván MDF/MFC",
                  "/van-mdf/",
                  "Chọn cốt ván và bề mặt theo hạng mục.",
                ],
                [
                  "MDF chống ẩm",
                  "/mdf-chong-am/",
                  "Xem hướng chọn cốt khi hạng mục có yêu cầu riêng về môi trường.",
                ],
                [
                  "Cắt và dán cạnh",
                  "/bao-gia/",
                  "Gửi khổ cắt, độ dày và yêu cầu dán cạnh đồng màu.",
                ],
                [
                  "Gia công CNC",
                  "/gia-cong-cnc/",
                  "Gửi file kỹ thuật nếu có đường cắt, lỗ hoặc rãnh.",
                ],
              ].map(([title, href, text]) => (
                <Link
                  key={href}
                  href={href}
                  className="group border border-forest-900/12 bg-white p-6 transition-[transform,box-shadow,border-color] duration-[180ms] ease-out hover:-translate-y-1 hover:border-wood-500/60 hover:shadow-[0_16px_34px_rgba(7,59,40,.09)]"
                >
                  <h3 className="text-lg font-extrabold text-forest-950">
                    {title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {text}
                  </p>
                  <ArrowRight
                    size={17}
                    className="mt-7 text-wood-600 transition-transform duration-[180ms] ease-out group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#f4f6f1] py-16 lg:py-20">
          <div className="container-shell grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
            <div>
              <p className="eyebrow">KHU VỰC PHỤC VỤ</p>
              <h2 className="mt-4 font-display text-3xl font-extrabold text-forest-950 sm:text-4xl">
                Xem địa chỉ trước khi ghé.
              </h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {locations.map((location) => (
                <article
                  key={location.id}
                  className="border border-forest-900/12 bg-white p-5"
                >
                  <MapPin
                    size={18}
                    className="text-wood-600"
                    aria-hidden="true"
                  />
                  <h3 className="mt-4 font-extrabold text-forest-950">
                    {location.name}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {location.address}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-24">
          <div className="container-shell max-w-4xl">
            <MaterialDisclaimer />
            <div className="mt-10 grid gap-4">
              <details className="group border-b border-forest-900/15 py-4">
                <summary className="cursor-pointer list-none pr-8 text-base font-extrabold text-forest-950 marker:hidden">
                  Thông tin quan hệ thương hiệu được thể hiện thế nào?
                </summary>
                <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">
                  Trang này tập trung vào việc tra cứu mã Melamine Ba Thanh. Mọi
                  thông tin về đại lý hoặc độc quyền không được suy ra từ việc
                  mã xuất hiện trong bảng; khi cần, hãy hỏi trực tiếp theo mã.
                </p>
              </details>
              <details className="group border-b border-forest-900/15 py-4">
                <summary className="cursor-pointer list-none pr-8 text-base font-extrabold text-forest-950 marker:hidden">
                  Cần gửi gì để hỏi đúng mã?
                </summary>
                <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">
                  Gửi mã, loại cốt ván, độ dày, khổ cắt, số lượng, yêu cầu dán
                  cạnh và file CNC nếu có.
                </p>
              </details>
              <details className="group border-b border-forest-900/15 py-4">
                <summary className="cursor-pointer list-none pr-8 text-base font-extrabold text-forest-950 marker:hidden">
                  Ảnh trên bảng màu có phải màu tuyệt đối không?
                </summary>
                <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">
                  Không. Ảnh phụ thuộc màn hình và ánh sáng; hãy kiểm tra mẫu
                  hoặc catalogue thực tế trước khi đặt hàng.
                </p>
              </details>
            </div>
            <div className="mt-10">
              <ProductInquiryCTA />
            </div>
          </div>
        </section>
      </div>
    </SiteShell>
  );
}
