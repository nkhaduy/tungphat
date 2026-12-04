import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ArticleLanding } from "@/components/content/ArticleLanding";
import { articleSchema, type ArticleFrontmatter } from "@/lib/content-schema";
import type { ContentEntry } from "@/lib/content";
import { applyArticleEditorial, getArticleFeaturedCaption } from "@/lib/editorial/article-editorial";

function makeArticle(slug: string): ContentEntry<ArticleFrontmatter> {
  return {
    ...articleSchema.parse({
      title: `Bài gốc ${slug}`,
      slug,
      excerpt: "Đoạn giới thiệu ban đầu của bài viết, đủ dài để kiểm tra cách áp dụng nội dung biên tập mới.",
      publishedAt: "2026-07-16",
      updatedAt: "2026-08-31",
      author: "Ban biên tập Tùng Phát",
      category: "Hướng dẫn CNC",
      tags: ["vật liệu gỗ"],
      featuredImage: "/images/editorial/original.webp",
      featuredImageAlt: "Ảnh gốc dùng trong bài kiểm tra nội dung.",
      seoTitle: "Tiêu đề gốc đủ dài cho bài viết kiểm tra",
      seoDescription: "Mô tả gốc của bài viết đủ dài để đáp ứng giới hạn metadata và kiểm tra nội dung được thay mới.",
      canonical: "",
      noindex: false,
      draft: false,
      featured: false,
      relatedProducts: ["van-mdf"],
      relatedArticles: [],
      faq: [{ question: "Bản vẽ CAD có phải là chương trình CNC không?", answer: "Không. Hai loại dữ liệu này phục vụ những bước khác nhau trong quy trình gia công." }],
    }),
    body: "## Nội dung cũ\n\nBản nháp fixture.",
    sourcePath: `payload://articles/${slug}`,
  };
}

describe("article editorial overrides", () => {
  it("replaces CNC intake copy with a clear technical guide while preserving CMS identity and publication date", () => {
    const original = makeArticle("chuan-bi-file-cnc");
    const article = applyArticleEditorial(original);

    expect(article.title).toContain("CNC");
    expect(article.body).toContain("CAD");
    expect(article.body).toContain("CAM");
    expect(article.body).toContain("Đường bao, lỗ và rãnh");
    expect(article.body).not.toContain(".svg");
    expect(article.featuredImage).toBe("/images/editorial/photography/cnc-machine-woodshop.webp");
    expect(article.faq).toEqual([]);
    expect(article.publishedAt).toBe(original.publishedAt);
    expect(article.updatedAt).toBe("2026-12-04");
    expect(article.author).toBe(original.author);
    expect(article.sourcePath).toBe(original.sourcePath);
  });

  it("uses verified real-photo assets and clear technical copy for gỗ ghép and MDF", () => {
    const panel = applyArticleEditorial(makeArticle("go-ghep-la-gi"));
    const mdf = applyArticleEditorial(makeArticle("mdf-thuong-va-chong-am"));

    expect(panel.title).toBe("Gỗ ghép thanh là gì? Cấu tạo, phân loại, ưu nhược điểm và ứng dụng");
    expect(panel.updatedAt).toBe("2026-12-04");
    expect(panel.body).toContain("finger joint");
    expect(panel.body).toContain("Các phương pháp ghép gỗ phổ biến");
    expect(panel.body).toContain("ghép finger joint để kéo dài phôi");
    expect(panel.body).toContain("Các thanh gỗ xẻ xếp thành chồng");
    expect(panel.body).toContain("finger-joint-closeup-viinamaki.webp");
    expect(panel.body).toContain("wood-surface-pexels.webp");
    expect(panel.body).toContain("CC BY-SA 4.0");
    expect(panel.body).not.toContain("wooden-boards-workshop.webp");
    expect(panel.body).not.toContain("solid-wood-panel-fingerjoint-pk0001.webp");
    expect(panel.body).not.toContain("wood-processing-conveyor.webp");
    expect(panel.body).not.toContain("wooden-furniture-interior.webp");
    expect(panel.body).not.toContain("wood-panel-construction.svg");
    expect(panel.body).not.toMatch(/đã đổi kích thước|đã cắt ảnh|đã resize|đã crop|Bản này chia sẻ theo cùng giấy phép/iu);
    expect(panel.body.match(/!\[[^\]]+\]\([^)]+\)/gu)).toHaveLength(6);
    expect(panel.featuredImage).toBe("/sanpham-media/go-ghep-cao-su.webp");
    expect(mdf.body).toContain("MDF.H");
    expect(mdf.body).toContain("Cốt ván và lớp phủ là hai phần khác nhau");
    expect(mdf.body).not.toContain("MDF thường thường");
    expect(mdf.body).not.toMatch(/đã đổi kích thước|đã cắt ảnh|đã resize|đã crop|Bản này chia sẻ theo cùng giấy phép/iu);
    expect(mdf.featuredImage).toBe("/sanpham-media/mdf-chong-am.webp");
    expect(mdf.faq).toEqual([]);
  });

  it("returns concise descriptive captions without public processing notes", () => {
    expect(getArticleFeaturedCaption("go-ghep-la-gi")).toMatchObject({
      text: "Bề mặt tấm gỗ ghép cao su",
      credit: "",
    });
    expect(getArticleFeaturedCaption("mdf-thuong-va-chong-am")).toMatchObject({
      text: "MDF chống ẩm lõi xanh",
      credit: "",
    });
    expect(getArticleFeaturedCaption("chuan-bi-file-cnc")).toMatchObject({
      text: "Ảnh minh họa máy CNC",
      credit: "",
    });
  });

  it("keeps captions short, credits licensed photography, and places mobile related links after the article body", () => {
    const article = applyArticleEditorial(makeArticle("go-ghep-la-gi"));
    const html = renderToStaticMarkup(createElement(ArticleLanding, {
      article,
      relatedItems: [{ href: "/go-ghep/", label: "Gỗ ghép", kind: "Vật liệu" }],
      editorialMediaCaptions: true,
    }));
    const mdfHtml = renderToStaticMarkup(createElement(ArticleLanding, {
      article: applyArticleEditorial(makeArticle("mdf-thuong-va-chong-am")),
      relatedItems: [],
      editorialMediaCaptions: true,
    }));
    const contentStart = html.indexOf('id="article-content"');
    const answerEnd = html.indexOf("</div>", html.indexOf('data-answer-block', contentStart));
    const relatedBottom = html.indexOf('class="editorial-related-bottom"');

    expect(html).toContain("Bề mặt tấm gỗ ghép cao su");
    expect(html).toContain('alt="Các thanh gỗ xẻ xếp thành chồng"');
    expect(html).toContain('alt="Cận cảnh mối nối finger joint trên thanh gỗ"');
    expect(html).toContain("CC BY-SA 4.0");
    expect(html).toContain("Santeri Viinamäki");
    expect(html).not.toContain("đã thu nhỏ ảnh");
    expect(html).not.toContain("đã được resize");
    expect(mdfHtml).toContain("MDF chống ẩm lõi xanh");
    expect(relatedBottom).toBeGreaterThan(answerEnd);
    expect(html).not.toContain('class="editorial-sidebar"');
  });

  it("leaves articles without an editorial override untouched", () => {
    const original = makeArticle("bai-viet-khac");
    expect(applyArticleEditorial(original)).toBe(original);
    expect(getArticleFeaturedCaption("bai-viet-khac")).toBeNull();
  });
});
