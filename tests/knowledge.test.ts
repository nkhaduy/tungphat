import { describe, expect, it } from "vitest";
import { buildKnowledgeIndex } from "@/lib/knowledge";

describe("machine-readable knowledge index", () => {
  it("contains only public published content with canonical URLs", async () => {
    const index = await buildKnowledgeIndex();
    const urls = index.pages.map((page) => page.url);

    expect(index.schemaVersion).toBe("1.0");
    expect(index.business.name).toBe("Công ty TNHH TMDV Gỗ Tùng Phát");
    expect(index.business.url).toBe("https://gotungphat.com/");
    expect(urls).toContain("https://gotungphat.com/van-mdf/");
    expect(urls).toContain("https://gotungphat.com/bai-viet/go-ghep-la-gi/");
    expect(urls).toContain("https://gotungphat.com/bai-viet/mdf-thuong-va-chong-am/");
    expect(urls).toContain("https://gotungphat.com/bai-viet/chuan-bi-file-cnc/");
    expect(urls.every((url) => url.endsWith("/"))).toBe(true);
    expect(index.pages.find((page) => page.url.endsWith("/go-ghep/"))?.type).toBe("CollectionPage");
    expect(index.locations.map((location) => location.image)).toEqual([
      "https://cdn.mdftungphat.com/uploads/chi-nhanh-1.webp",
      "https://cdn.mdftungphat.com/uploads/chi-nhanh-2.webp",
    ]);

    const expectedEditorialArticles = [
      {
        url: "https://gotungphat.com/bai-viet/chuan-bi-file-cnc/",
        name: "File CNC gỗ: Từ bản vẽ CAD đến đường chạy dao",
        description: "Bản vẽ CAD mô tả hình học và kích thước. CAM chọn cách cắt và tạo đường chạy dao; kiểm tra đơn vị, đường bao, lỗ, rãnh và mặt chuẩn trước khi gửi gia công.",
      },
      {
        url: "https://gotungphat.com/bai-viet/go-ghep-la-gi/",
        name: "Gỗ ghép thanh: cấu tạo, cách ghép và ứng dụng",
        description: "Gỗ ghép thanh là tấm tạo từ nhiều thanh gỗ liên kết bằng keo. Cấu trúc ghép, hướng vân, mặt gỗ và điều kiện sử dụng quyết định cách chọn cho từng hạng mục.",
      },
      {
        url: "https://gotungphat.com/bai-viet/mdf-thuong-va-chong-am/",
        name: "MDF thường và MDF chống ẩm: khác nhau ở đâu?",
        description: "MDF thường phù hợp để cân nhắc cho nội thất khô; loại chống ẩm được phân loại cho điều kiện ẩm theo từng sản phẩm. Cả cốt, lớp phủ và cạnh đều cần xem riêng.",
      },
    ];
    for (const expected of expectedEditorialArticles) {
      expect(index.pages.find((page) => page.url === expected.url)).toMatchObject({ ...expected, updatedAt: "2026-12-02" });
    }
  });
});
