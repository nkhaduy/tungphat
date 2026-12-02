import { describe, expect, it } from "vitest";
import { resolveContentMetadataCopy } from "@/lib/content-metadata";

describe("live SEO migration baseline", () => {
  it.each([
    {
      path: "/bai-viet/chuan-bi-file-cnc",
      title: "File CNC gỗ: Bản vẽ CAD và đường gia công | Tùng Phát",
      description:
        "Phân biệt bản vẽ CAD và chương trình gia công CNC; kiểm tra đơn vị, đường bao, lỗ, rãnh, mặt chuẩn và các lỗi hình học trước khi cắt ván.",
    },
    {
      path: "/bai-viet/go-ghep-la-gi",
      title: "Gỗ ghép thanh: cấu tạo, cách ghép và ứng dụng | Tùng Phát",
      description:
        "Tìm hiểu cấu tạo gỗ ghép thanh, ghép cạnh và finger joint; cách đọc bề mặt, giới hạn sử dụng và điểm cần kiểm tra khi chọn tấm.",
    },
    {
      path: "/bai-viet/mdf-thuong-va-chong-am",
      title: "MDF thường và MDF chống ẩm: cách chọn | Tùng Phát",
      description:
        "So sánh MDF thường và MDF chống ẩm theo cấu tạo, môi trường sử dụng, lớp phủ và cạnh ván; chống ẩm không đồng nghĩa chống nước.",
    },
  ])("uses the editorial title and description for $path", ({ path, title, description }) => {
    expect(
      resolveContentMetadataCopy({ seoTitle: "CMS title", seoDescription: "CMS description" }, path),
    ).toEqual({ title, description });
  });

  it("leaves metadata outside the migration baseline untouched", () => {
    expect(
      resolveContentMetadataCopy({ seoTitle: "MDF", seoDescription: "Mô tả MDF" }, "/van-mdf"),
    ).toEqual({ title: "MDF", description: "Mô tả MDF" });
  });
});
