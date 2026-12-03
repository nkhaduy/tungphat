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
        name: "Chuẩn bị file CNC gỗ: từ bản vẽ đến đường chạy dao",
        description: "Bản vẽ cho biết hình dáng và kích thước chi tiết; CAM chuyển phần hình học đó thành đường gia công mà máy có thể chạy.",
        updatedAt: "2026-12-03",
      },
      {
        url: "https://gotungphat.com/bai-viet/go-ghep-la-gi/",
        name: "Gỗ ghép thanh là gì? Cấu tạo, phân loại, ưu nhược điểm và ứng dụng",
        description: "Gỗ ghép thanh được tạo từ những thanh gỗ tự nhiên ghép thành tấm rộng. Thớ gỗ, mắt gỗ và đường ghép vẫn hiện trên mặt ván; vật liệu thường được dùng làm mặt bàn, kệ và các chi tiết nội thất để lộ vân gỗ.",
        updatedAt: "2026-12-03",
      },
      {
        url: "https://gotungphat.com/bai-viet/mdf-thuong-va-chong-am/",
        name: "MDF thường và MDF chống ẩm: so sánh cấu tạo và ứng dụng",
        description: "MDF thường dùng trong không gian khô; các dòng MDF chống ẩm được phân loại cho môi trường ẩm trong nhà theo tài liệu của nhà sản xuất. Cấu tạo lõi, lớp phủ và cạnh tấm quyết định cách vật liệu được dùng trong nội thất.",
        updatedAt: "2026-12-03",
      },
    ];
    for (const expected of expectedEditorialArticles) {
      expect(index.pages.find((page) => page.url === expected.url)).toMatchObject(expected);
    }
  });
});
