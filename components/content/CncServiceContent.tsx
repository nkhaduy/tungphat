import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { MarkdownContent } from "@/components/content/MarkdownContent";
import type { ContentEntry } from "@/lib/content";
import type { ServicePageFrontmatter } from "@/lib/content-schema";
import { resolveCncEditorial } from "@/lib/cnc-service-editorial";
import { resolveMediaUrl } from "@/lib/media";
import { SiteShell } from "@/components/site/SiteShell";
import { TrackedLink } from "@/components/TrackedLink";
import { PageHero } from "@/components/ui/PageHero";
import { SITE_URL, ZALO_URL, absolutePageUrl, breadcrumbSchema, schemaPageId, webPageSchema } from "@/lib/seo";

export const cncServiceCopy = {
  "gia-cong-cnc": {
    title: "Gia công CNC ván gỗ tại Thủ Đức",
    description: "Dịch vụ cắt, khoan và soi rãnh ván gỗ cho các chi tiết nội thất. Tùng Phát trao đổi phạm vi gia công theo từng yêu cầu.",
    heading: "Quy trình gia công CNC ván gỗ",
    paragraphs: [
      "Máy CNC dùng dao cắt điều khiển theo chương trình để tạo biên dạng, lỗ và rãnh trên tấm ván. Bản vẽ CAD mô tả hình dạng cùng kích thước thành phẩm; ở bước CAM, người lập trình xác định phôi, gốc tọa độ, dao cắt và thứ tự chạy. Mô phỏng đường dao giúp kiểm tra đường đi của dao trước khi xuất chương trình gia công.",
      "Các phần việc Tùng Phát giới thiệu gồm cắt biên dạng, khoan lỗ và soi rãnh trên ván gỗ. Một chi tiết có thể kết hợp nhiều công đoạn trong cùng phương án gia công. Loại ván, độ dày, lớp phủ và hình học chi tiết ảnh hưởng đến lựa chọn dao cũng như cách bố trí chi tiết trên tấm.",
      "CNC thường được dùng để tạo các chi tiết tủ, cánh trang trí, vách và bộ phận lắp ghép cần hình dạng lặp lại. Trên bản vẽ, kích thước thành phẩm cần tách biệt với đường tâm dao; các cạnh nhìn thấy, mặt phủ và hướng vân cũng góp phần quyết định cách sắp xếp phôi. Sau khi máy cắt, cạnh MDF lộ cốt sợi, còn vân trên gỗ tự nhiên chạy theo thớ thanh.",
    ],
    references: [
      { label: "Autodesk Fusion: tổng quan quy trình Manufacture", href: "https://help.autodesk.com/view/fusion360/ENU/?guid=GUID-BEC5DEA9-AC3E-4FA8-998E-4AE8CD0D0B1E" },
      { label: "Autodesk Fusion: tạo setup và xác định phôi", href: "https://help.autodesk.com/cloudhelp/ENU/Fusion-CAM/files/GUID0BDA384D-600F-4DDB-9578-03B72EB7423D.htm" },
    ],
    faq: [],
  },
  "cat-cnc-go": {
    title: "Cắt CNC gỗ tại Thủ Đức",
    description: "Cắt chi tiết và biên dạng gỗ cho hạng mục nội thất; trao đổi với Tùng Phát để kiểm tra khả năng gia công từng vật liệu.",
    heading: "Đường bao, lỗ và rãnh trên chi tiết",
    paragraphs: [
      "Khi cắt CNC, dao đi theo đường chạy được lập từ biên dạng của chi tiết. Tâm dao nằm lệch khỏi đường vẽ một khoảng bằng bán kính dao; CAM dùng phần bù này để giữ kích thước hoàn thiện ở mức thiết kế. Với lỗ và khe hẹp, đường kính dao còn quyết định kích thước nhỏ nhất có thể gia công bằng một lượt cắt.",
      "Một tấm có thể cần nhiều loại đường chạy: cắt rời đường bao, khoan lỗ lắp phụ kiện và soi rãnh để tạo bậc hoặc khe lắp ghép. Độ sâu và vị trí từng đường chạy cần được thể hiện rõ trên bản vẽ. Các chi tiết có góc trong nhỏ thường cần bo theo bán kính dao, hoặc xử lý thêm bằng một công đoạn khác.",
      "Khi xếp chi tiết gỗ ghép lên tấm, hướng các thanh và đường vân ảnh hưởng đến diện mạo của mặt bàn, cánh tủ hay vách sau khi lắp. Chi tiết đặt cạnh nhau có thể lấy từ những vùng khác nhau của tấm, nên việc sắp xếp trên phôi cũng quan trọng như biên dạng cắt. Các mép lộ ra được thể hiện riêng để người làm nội thất chọn cách dán cạnh, chà nhám hoặc hoàn thiện phù hợp.",
    ],
    references: [
      { label: "Autodesk Fusion: đường chạy dao 2D Profile", href: "https://help.autodesk.com/cloudhelp/ENU/Fusion-CAM/files/MFG-2D-PROFILE.htm" },
      { label: "Autodesk Fusion: tạo setup và xác định phôi", href: "https://help.autodesk.com/cloudhelp/ENU/Fusion-CAM/files/GUID0BDA384D-600F-4DDB-9578-03B72EB7423D.htm" },
    ],
    faq: [],
  },
  "gia-cong-cnc-mdf": {
    title: "Gia công CNC MDF tại Thủ Đức",
    description: "Gia công chi tiết MDF thường và MDF chống ẩm, gồm cắt, khoan hoặc soi rãnh theo khả năng thực hiện của từng yêu cầu.",
    heading: "Cốt ván, mặt phủ và cạnh sau gia công",
    paragraphs: [
      "MDF có cốt sợi tương đối đồng đều, thuận tiện để cắt đường cong, tạo lỗ và soi rãnh. Mặt ván thường được phủ Melamine, Laminate, Acrylic hoặc sơn; khi gia công, lớp hoàn thiện nằm trên bề mặt còn cốt sợi lộ ở cạnh cắt. Cấu tạo tấm vì vậy ảnh hưởng đến cách bố trí mặt nhìn và xử lý mép chi tiết.",
      "MDF thường được sản xuất cho nội thất trong môi trường khô; một số dòng MDF chống ẩm được phân loại cho điều kiện ẩm hơn theo tài liệu của nhà sản xuất. Chống ẩm không có nghĩa là chống nước. Lỗ khoan, cạnh cắt và mối nối vẫn có thể hút nước nếu để hở hoặc tiếp xúc lâu với nước đọng.",
      "Bản vẽ gia công thể hiện đường bao, lỗ và rãnh cùng độ sâu cần thiết. Với MDF phủ sẵn, mặt có hoa văn và mặt sau được nhận diện riêng để chi tiết lắp đúng chiều; cạnh nào sẽ nhìn thấy cũng cần được tính trong thiết kế. Khi lên bộ chi tiết tủ, vị trí lỗ liên kết và rãnh hậu thường được đặt theo cấu tạo lắp ráp, còn chiều vân trên mặt phủ ảnh hưởng đến hướng xếp phôi.",
    ],
    references: [
      { label: "Composite Panel Association: Medium Density Fiberboard", href: "https://www.compositepanel.org/products/medium-density-fiberboard/" },
      { label: "Autodesk Fusion: đường chạy dao 2D Profile", href: "https://help.autodesk.com/cloudhelp/ENU/Fusion-CAM/files/MFG-2D-PROFILE.htm" },
    ],
    faq: [],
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
  </SiteShell></>;
}
