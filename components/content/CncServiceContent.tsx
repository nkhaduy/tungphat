import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { MarkdownContent } from "@/components/content/MarkdownContent";
import type { ContentEntry } from "@/lib/content";
import type { ServicePageFrontmatter } from "@/lib/content-schema";
import { resolveCncEditorial } from "@/lib/cnc-service-editorial";
import { resolveMediaUrl } from "@/lib/media";
import { FaqList } from "@/components/content/FaqList";
import { SiteShell } from "@/components/site/SiteShell";
import { TrackedLink } from "@/components/TrackedLink";
import { ContactCTA } from "@/components/ui/ContactCTA";
import { PageHero } from "@/components/ui/PageHero";
import { SITE_URL, ZALO_URL, absolutePageUrl, breadcrumbSchema, schemaPageId, webPageSchema } from "@/lib/seo";

export const cncServiceCopy = {
  "gia-cong-cnc": {
    title: "Gia công CNC ván gỗ tại Thủ Đức",
    description: "Dịch vụ cắt, khoan và soi rãnh ván gỗ cho các chi tiết nội thất. Tùng Phát trao đổi phạm vi gia công theo từng yêu cầu.",
    heading: "Từ bản vẽ đến đường chạy dao",
    paragraphs: [
      "Gia công CNC chuyển hình học của chi tiết thành các đường chạy dao mà máy có thể thực hiện. Trong CAD, bản vẽ mô tả hình dạng và kích thước; CAM bổ sung phôi, gốc tọa độ, dao, độ sâu và trình tự gia công. Bước mô phỏng giúp kiểm tra đường chạy trước khi xuất chương trình, nhưng không thay cho xác nhận vật liệu, cách gá và phương án thực tế.",
      "Tùng Phát giới thiệu các phần việc cắt, khoan và soi rãnh trên ván gỗ. Mỗi chi tiết cần được xem theo loại ván, độ dày, mặt phủ, kích thước, số lượng và hình học; không có một file mẫu hay quy cách chung cho mọi sản phẩm. Gửi bản vẽ hoặc danh sách chi tiết để trao đổi phạm vi phù hợp.",
      "Khi chuẩn bị yêu cầu, nêu đơn vị đo, kích thước thành phẩm, mặt nhìn thấy, đường bao trong và ngoài, lỗ, rãnh cùng phần cạnh cần hoàn thiện. Với tấm có vân, đánh dấu hướng vân. Phần nhận gia công, định dạng file, dung sai và báo giá cần được xác nhận theo hồ sơ cụ thể.",
    ],
    references: [
      { label: "Autodesk Fusion: tổng quan quy trình Manufacture", href: "https://help.autodesk.com/view/fusion360/ENU/?guid=GUID-BEC5DEA9-AC3E-4FA8-998E-4AE8CD0D0B1E" },
      { label: "Autodesk Fusion: tạo setup và xác định phôi", href: "https://help.autodesk.com/cloudhelp/ENU/Fusion-CAM/files/GUID0BDA384D-600F-4DDB-9578-03B72EB7423D.htm" },
    ],
    faq: [{ question: "Gia công CNC có những phần việc nào?", answer: "Tùy yêu cầu, phần việc có thể gồm cắt, khoan và soi rãnh. Tùng Phát kiểm tra từng hạng mục trước khi xác nhận." }, { question: "Chi phí gia công được xác định thế nào?", answer: "Chi phí phụ thuộc vào vật liệu, số lượng và phạm vi công việc. Liên hệ Tùng Phát để trao đổi báo giá." }],
  },
  "cat-cnc-go": {
    title: "Cắt CNC gỗ tại Thủ Đức",
    description: "Cắt chi tiết và biên dạng gỗ cho hạng mục nội thất; trao đổi với Tùng Phát để kiểm tra khả năng gia công từng vật liệu.",
    heading: "Đường bao, lỗ và rãnh trên chi tiết",
    paragraphs: [
      "Một bản cắt có thể gồm biên dạng ngoài, lỗ hoặc hốc bên trong. Vị trí đường chạy dao so với đường vẽ ảnh hưởng đến kích thước thành phẩm; vì vậy cần phân biệt kích thước chi tiết với đường dao, nhất là khi lỗ hoặc khe có dung sai riêng. Cách bù dao và thứ tự chạy phụ thuộc phần mềm CAM, dao và phương án gia công.",
      "Bản vẽ cần dùng một đơn vị đo thống nhất, thể hiện kích thước thành phẩm và khép kín những biên dạng dự kiến cắt rời. Nếu cùng một chi tiết có cả đường cắt, lỗ khoan và rãnh, hãy ghi rõ độ sâu hoặc thông tin còn thiếu để kiểm tra trước khi lập đường chạy dao.",
      "Với gỗ ghép, đánh dấu mặt nhìn thấy và hướng thanh nếu các chi tiết sẽ đặt liền nhau. Vân và mối ghép có thể khác giữa các tấm; bản vẽ không cho biết trước màu hay vị trí mắt gỗ của từng tấm. Loại gỗ, quy cách, số lượng và phần cạnh cần hoàn thiện được xem cùng file trước khi xác nhận phạm vi.",
    ],
    references: [
      { label: "Autodesk Fusion: đường chạy dao 2D Profile", href: "https://help.autodesk.com/cloudhelp/ENU/Fusion-CAM/files/MFG-2D-PROFILE.htm" },
      { label: "Autodesk Fusion: tạo setup và xác định phôi", href: "https://help.autodesk.com/cloudhelp/ENU/Fusion-CAM/files/GUID0BDA384D-600F-4DDB-9578-03B72EB7423D.htm" },
    ],
    faq: [{ question: "Gỗ ghép có thể cắt CNC không?", answer: "Có thể xem xét gia công gỗ ghép sau khi kiểm tra loại gỗ, quy cách và chi tiết cần làm." }, { question: "Cắt CNC có thể kết hợp khoan hoặc soi rãnh không?", answer: "Các phần việc này có thể được xem xét cùng yêu cầu cắt; phạm vi thực hiện cần được xác nhận cụ thể." }],
  },
  "gia-cong-cnc-mdf": {
    title: "Gia công CNC MDF tại Thủ Đức",
    description: "Gia công chi tiết MDF thường và MDF chống ẩm, gồm cắt, khoan hoặc soi rãnh theo khả năng thực hiện của từng yêu cầu.",
    heading: "Cốt ván, mặt phủ và cạnh sau gia công",
    paragraphs: [
      "MDF là ván sợi có bề mặt tương đối nhẵn và đồng nhất; cốt sợi lộ ra ở vị trí cắt, khoan hoặc soi. Với chi tiết có lớp phủ trang trí, mặt phủ, mặt sau và phần cạnh sau gia công là những thông tin riêng cần ghi trên bản vẽ. Không thể suy ra cách hoàn thiện chỉ từ tên màu bề mặt.",
      "MDF thường và MDF chống ẩm không phải một quy cách duy nhất. Chống ẩm không đồng nghĩa chống nước; loại ván, cạnh cắt, lỗ khoan và mối nối đều ảnh hưởng đến cách chi tiết được dùng. Nêu dòng ván hoặc ảnh nhãn nếu đã chọn, đồng thời ghi độ dày và môi trường dự kiến.",
      "Đánh dấu đường bao, lỗ, rãnh, mặt cần nhìn và cạnh sẽ dán chỉ hoặc sơn. Nếu kích thước trong bản vẽ là kích thước thành phẩm, ghi rõ để tách khỏi đường chạy dao. Phạm vi nhận gia công, định dạng file và dung sai không được suy từ hướng dẫn chung; cần trao đổi theo tấm và chi tiết cụ thể.",
    ],
    references: [
      { label: "Composite Panel Association: Medium Density Fiberboard", href: "https://www.compositepanel.org/products/medium-density-fiberboard/" },
      { label: "Autodesk Fusion: đường chạy dao 2D Profile", href: "https://help.autodesk.com/cloudhelp/ENU/Fusion-CAM/files/MFG-2D-PROFILE.htm" },
    ],
    faq: [{ question: "MDF chống ẩm có thể gia công CNC không?", answer: "Có thể xem xét gia công sau khi kiểm tra cốt ván, bề mặt và chi tiết. MDF chống ẩm không đồng nghĩa với chống nước." }, { question: "MDF đã phủ bề mặt có gia công được không?", answer: "Khả năng gia công cần được kiểm tra theo loại bề mặt, tấm ván và phần việc cụ thể." }],
  },
} as const;

export type CncServiceSlug = keyof typeof cncServiceCopy;
export function isCncServiceSlug(slug: string): slug is CncServiceSlug { return Object.prototype.hasOwnProperty.call(cncServiceCopy, slug); }

export function CncServiceContent({ slug, page }: { slug: CncServiceSlug; page?: ContentEntry<ServicePageFrontmatter> }) {
  const copy = cncServiceCopy[slug];
  const editorial = resolveCncEditorial(page);
  const title = editorial?.title || copy.title;
  const description = editorial?.excerpt || copy.description;
  const path = `/${slug}`;
  const serviceId = schemaPageId(path, "service");
  const schema = { "@context": "https://schema.org", "@type": "Service", "@id": serviceId, name: title, description, serviceType: "Gia công CNC ván gỗ", url: absolutePageUrl(path), areaServed: { "@type": "City", name: "TP. Hồ Chí Minh" }, provider: { "@id": `${SITE_URL}/#organization` } };
  const crumbs = slug === "gia-cong-cnc" ? [{ name: "Trang chủ", path: "/" }, { name: title, path }] : [{ name: "Trang chủ", path: "/" }, { name: "Gia công CNC", path: "/gia-cong-cnc" }, { name: title, path }];
  return <><JsonLd data={[webPageSchema({ path, name: title, description, primaryEntityId: serviceId }), breadcrumbSchema(crumbs), schema]} /><SiteShell>
    <PageHero breadcrumbs={crumbs.map((item, index) => ({ label: item.name, ...(index < crumbs.length - 1 ? { href: item.path } : {}) }))} eyebrow="Dịch vụ gia công" title={title} description={description} image={{ src: editorial && page ? resolveMediaUrl(page.featuredImage) : "/images/cnc-service.webp", alt: editorial && page ? page.featuredImageAlt : "Ảnh tham khảo máy CNC gia công ván gỗ", priority: true }} actions={<TrackedLink href={ZALO_URL} target="_blank" rel="noopener noreferrer" eventName="request_quote" eventProperties={{ location: slug === "gia-cong-cnc" ? "cnc_hero" : `${slug}_hero`, channel: "zalo" }} className="pressable inline-flex min-h-14 items-center justify-center gap-2 bg-wood-600 px-6 text-sm font-extrabold text-white hover:bg-wood-700"><MessageCircle size={18} aria-hidden="true" />Liên hệ báo giá</TrackedLink>} />
    <section data-answer-block className="section-space bg-white"><div className="container-shell max-w-4xl"><h2 className="text-3xl font-extrabold text-forest-950">{copy.heading}</h2>{editorial ? <MarkdownContent className="mt-5">{editorial.body}</MarkdownContent> : copy.paragraphs.map((paragraph) => <p key={paragraph} className="mt-5 text-base leading-8 text-slate-700">{paragraph}</p>)}{copy.references.length ? <div className="mt-8 border-t border-forest-900/10 pt-5"><h3 className="text-sm font-bold text-forest-950">Tài liệu kỹ thuật liên quan</h3><ul className="mt-3 flex flex-wrap gap-x-6 gap-y-3 text-sm">{copy.references.map((reference) => <li key={reference.href}><a href={reference.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-forest-900 underline underline-offset-4">{reference.label}</a></li>)}</ul></div> : null}<nav aria-label="Nội dung liên quan" className="mt-8 flex flex-wrap gap-x-6 gap-y-4 text-sm font-bold text-forest-900">{Object.entries(cncServiceCopy).filter(([key]) => key !== slug).map(([key, value]) => <Link key={key} href={`/${key}/`} className="underline underline-offset-4">{value.title}</Link>)}<Link href="/bai-viet/" className="underline underline-offset-4">Kiến thức vật liệu và CNC</Link><Link href="/bai-viet/chuan-bi-file-cnc/" className="underline underline-offset-4">Kiến thức chuẩn bị gia công CNC</Link><Link href="/san-pham/" className="underline underline-offset-4">Xem vật liệu</Link>{slug === "gia-cong-cnc" && <Link href="/du-an/" className="underline underline-offset-4">Xem ảnh xưởng và chi nhánh</Link>}</nav></div></section>
    <FaqList items={editorial?.faq.length ? editorial.faq : [...copy.faq]} />
    <ContactCTA title="Cần trao đổi về gia công?" description="Liên hệ Tùng Phát để tìm hiểu phạm vi dịch vụ và nhận báo giá theo nhu cầu." zaloLabel="Liên hệ báo giá" />
  </SiteShell></>;
}
