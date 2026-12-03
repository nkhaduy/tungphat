import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { CncServiceContent, cncServiceCopy } from "@/components/content/CncServiceContent";

describe("CNC service page editorial depth", () => {
  it.each(["gia-cong-cnc", "cat-cnc-go", "gia-cong-cnc-mdf"] as const)("provides useful service guidance and primary technical sources for %s", (slug) => {
    const page = cncServiceCopy[slug];
    const words = page.paragraphs.join(" ").trim().split(/\s+/u).filter(Boolean);

    expect(page.paragraphs.length).toBeGreaterThanOrEqual(3);
    expect(words.length).toBeGreaterThan(100);
    expect(page.references.length).toBeGreaterThan(0);
    expect(page.references.some(({ href }) => href.startsWith("https://help.autodesk.com/"))).toBe(true);
    expect(page.faq).toEqual([]);
    expect(page.paragraphs.join(" ")).not.toMatch(/Gửi bản vẽ hoặc danh sách chi tiết|Liên hệ Tùng Phát để trao đổi báo giá|cần được xác nhận theo hồ sơ cụ thể/iu);
  });

  it("does not repeat the service content in a forced FAQ block", () => {
    const html = renderToStaticMarkup(createElement(CncServiceContent, { slug: "gia-cong-cnc" }));

    expect(html).not.toContain("Câu hỏi thường gặp");
    expect(html).not.toContain("Thông tin cần biết trước khi đặt hàng");
  });
});
