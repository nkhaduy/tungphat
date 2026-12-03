import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ProductLanding } from "@/components/content/ProductLanding";
import type { ContentEntry } from "@/lib/content";
import type { ProductFrontmatter } from "@/lib/content-schema";

function makeProduct(slug: string): ContentEntry<ProductFrontmatter> {
  return {
    title: slug === "go-ghep" ? "Gỗ ghép" : "Ván gỗ công nghiệp",
    slug,
    category: "Ván và vật liệu",
    materialType: "Ván nội thất",
    supplier: "",
    dimensions: [],
    thicknesses: [],
    surfaces: [],
    standards: [],
    applications: ["Mặt bàn, kệ và chi tiết nội thất"],
    advantages: ["Có thể gia công thành nhiều dạng chi tiết"],
    limitations: ["Cần chọn theo cấu tạo và hoàn thiện của từng dòng"],
    orderingSteps: ["Gửi vật liệu, kích thước và số lượng cần hỏi"],
    excerpt: "Thông tin về các nhóm ván và ứng dụng thường gặp trong sản xuất nội thất.",
    featuredImage: "/sanpham-media/go-ghep-cao-su.webp",
    featuredImageAlt: "Bề mặt gỗ ghép cao su",
    gallery: [],
    video: "",
    catalogue: "",
    ogImage: "",
    status: "guide",
    quoteCta: "Gửi yêu cầu báo giá",
    publishedAt: "2026-11-01",
    updatedAt: "2026-12-02",
    draft: false,
    featured: false,
    seoTitle: "Vật liệu gỗ tại Tùng Phát: nhóm ván và ứng dụng",
    seoDescription: "Tìm hiểu các nhóm ván nội thất, cấu tạo cơ bản và ứng dụng thường gặp trước khi chọn vật liệu cho từng hạng mục.",
    canonical: "",
    noindex: false,
    faq: [],
    relatedArticles: [],
    body: "## Ứng dụng trong nội thất\n\nMặt bàn, kệ và chi tiết nội thất.",
    sourcePath: `test://${slug}`,
  } as ContentEntry<ProductFrontmatter>;
}

describe("product landing overview section", () => {
  it.each(["go-ghep", "van-go-cong-nghiep"]) (
    "marks the natural overview paragraph as the direct answer on %s",
    (slug) => {
      const markup = renderToStaticMarkup(createElement(ProductLanding, { product: makeProduct(slug) }));

      expect(markup).toMatch(/<section(?=[^>]*aria-labelledby="direct-answer-title")(?=[^>]*data-answer-block="")[^>]*>/u);
      expect(markup).toContain('id="direct-answer-title"');
      expect(markup).toContain("Tổng quan");
    },
  );
});
