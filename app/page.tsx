import { SITE_URL } from "@/lib/seo";
import { HomeContent } from "@/components/home/HomeContent";
import { HomeHero } from "@/components/home/HomeHero";
import { SiteShell } from "@/components/site/SiteShell";
import { JsonLd } from "@/components/JsonLd";
import { createPageMetadata, webPageSchema } from "@/lib/seo";
import { TrustindexReviews, type TrustindexReviewData } from "@/components/reviews/TrustindexReviews";
import { ContactCTA } from "@/components/ui/ContactCTA";
import trustindexReviews from "@/data/trustindex-reviews.json";

const homepageTitle = "Tùng Phát | Ván gỗ công nghiệp & Gia công CNC tại Thủ Đức";

export const metadata = {
  ...createPageMetadata({
    title: homepageTitle,
    description: "Chọn ván, bề mặt Thanh Thùy, Ba Thanh và dịch vụ cắt/CNC tại Tùng Phát, Thủ Đức. Tra mã màu rồi gửi quy cách để nhận báo giá.",
    path: "/"
  }),
  title: { absolute: homepageTitle }
};

export default async function Home() {
  return (
    <>
      <JsonLd data={webPageSchema({ path: "/", name: homepageTitle, description: "Tùng Phát cung cấp ván, bề mặt trang trí và nhận cắt, gia công CNC tại Thủ Đức.", primaryEntityId: `${SITE_URL}/#organization` })} />
      <SiteShell>
        <HomeHero />
        <HomeContent />
        <TrustindexReviews data={trustindexReviews as TrustindexReviewData} />
        <ContactCTA title="Đã chọn được vật liệu hoặc mã màu?" description="Gửi mã, loại ván, độ dày, số lượng và kích thước qua Zalo. Nếu cần cắt hoặc CNC, gửi thêm file hay bản vẽ để xưởng kiểm tra trước khi báo giá." zaloLabel="Gửi yêu cầu qua Zalo" />
      </SiteShell>
    </>
  );
}
