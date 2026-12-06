import { MessageCircle, Phone } from "lucide-react";
import { PageContainer } from "@/components/ui/PageContainer";
import { PHONE_DISPLAY, PHONE_HREF, ZALO_URL } from "@/lib/seo";

export function CatalogueLandingSupport({ supplierName }: { supplierName: string }) {
  return (
    <section className="border-b border-slate-200 bg-[#f7f8f5] py-6 sm:py-8" aria-label="Nguồn dữ liệu và hỗ trợ">
      <PageContainer className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-3xl text-sm leading-6 text-slate-700">
          Nguồn mã và hình mẫu {supplierName}: catalogue công khai của nhà cung cấp, được Tùng Phát tổng hợp để tra cứu. Hãy gửi mã để đối chiếu mẫu, quy cách và tình trạng hàng trước khi đặt.
        </p>
        <div className="flex shrink-0 flex-wrap gap-3">
          <a href={ZALO_URL} target="_blank" rel="noopener noreferrer" className="pressable inline-flex min-h-11 items-center justify-center gap-2 bg-wood-500 px-4 text-sm font-extrabold text-white hover:bg-wood-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wood-600">
            <MessageCircle size={16} aria-hidden="true" /> Gửi mã qua Zalo
          </a>
          <a href={PHONE_HREF} className="pressable inline-flex min-h-11 items-center justify-center gap-2 border border-forest-900/20 bg-white px-4 text-sm font-extrabold text-forest-950 hover:border-wood-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wood-600">
            <Phone size={16} aria-hidden="true" /> {PHONE_DISPLAY}
          </a>
        </div>
      </PageContainer>
    </section>
  );
}
