import { describe, expect, it } from "vitest";
import { resolveContentMetadataCopy } from "@/lib/content-metadata";

describe("live SEO migration baseline", () => {
  it.each([
    {
      path: "/bai-viet/chuan-bi-file-cnc",
      title: "Chuẩn bị file CNC gỗ: bản vẽ và đường gia công | Tùng Phát",
      description:
        "Từ bản vẽ CAD đến chương trình gia công CNC: tìm hiểu đơn vị đo, đường bao, lỗ, rãnh và cách chuẩn bị file cắt ván.",
    },
    {
      path: "/bai-viet/go-ghep-la-gi",
      title: "Gỗ ghép thanh là gì? Cấu tạo, phân loại và ứng dụng | Tùng Phát",
      description:
        "Tìm hiểu cách ghép cạnh và finger joint, cách phân loại bề mặt, loài gỗ thường dùng cùng ưu điểm và ứng dụng của gỗ ghép thanh.",
    },
    {
      path: "/bai-viet/mdf-thuong-va-chong-am",
      title: "MDF thường và MDF chống ẩm: cấu tạo và ứng dụng | Tùng Phát",
      description:
        "So sánh cấu tạo, bề mặt và ứng dụng của MDF thường và MDF chống ẩm; tìm hiểu cách lựa chọn theo môi trường sử dụng và hoàn thiện cạnh.",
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
