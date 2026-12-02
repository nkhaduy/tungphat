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
  it("replaces CNC intake copy with a technical guide while preserving CMS identity and publication date", () => {
    const original = makeArticle("chuan-bi-file-cnc");
    const article = applyArticleEditorial(original);

    expect(article.title).toContain("CAD");
    expect(article.body).toContain("CAD");
    expect(article.body).toContain("CAM");
    expect(article.body).toContain("Phân lớp đường bao và nhóm chi tiết");
    expect(article.body).toContain("cnc-file-errors.svg");
    expect(article.body).toContain("Đường bao phải khép kín");
    expect(article.body).toContain("Tùng Phát chưa công bố");
    expect(article.featuredImage).toBe("/images/editorial/cnc-router-woodcut.webp");
    expect(article.faq).toEqual([]);
    expect(article.publishedAt).toBe(original.publishedAt);
    expect(article.updatedAt).toBe("2026-12-02");
    expect(article.author).toBe(original.author);
    expect(article.sourcePath).toBe(original.sourcePath);
  });

  it("uses verified real-photo assets and fact-safe copy for gỗ ghép and MDF", () => {
    const panel = applyArticleEditorial(makeArticle("go-ghep-la-gi"));
    const mdf = applyArticleEditorial(makeArticle("mdf-thuong-va-chong-am"));

    expect(panel.body).toContain("finger joint");
    expect(panel.body).toContain("Không mặc định panel nội thất là tấm chịu lực kết cấu");
    expect(panel.featuredImage).toBe("/images/editorial/edge-glued-panel.webp");
    expect(mdf.body).toContain("MDF.H");
    expect(mdf.body).toContain("không có nghĩa tấm chịu được ngâm nước");
    expect(mdf.featuredImage).toBe("/images/editorial/mdf-sample.webp");
    expect(mdf.faq).toEqual([]);
  });

  it("returns license and source captions for all Wikimedia photographs", () => {
    expect(getArticleFeaturedCaption("go-ghep-la-gi")).toMatchObject({
      text: expect.stringContaining("đã thu nhỏ và chuyển sang WebP"),
      credit: "Kai Kemmann",
      license: "CC BY-SA 4.0",
      sourceUrl: expect.stringContaining("commons.wikimedia.org"),
    });
    expect(getArticleFeaturedCaption("mdf-thuong-va-chong-am")).toMatchObject({
      text: expect.stringContaining("đã thu nhỏ và chuyển sang WebP"),
      credit: "Vaderluck",
      license: "CC BY-SA 3.0",
      sourceUrl: expect.stringContaining("commons.wikimedia.org"),
    });
    expect(getArticleFeaturedCaption("chuan-bi-file-cnc")).toMatchObject({
      credit: "Gerda Feldmeier-Bold",
      license: "CC BY-SA 4.0",
      sourceUrl: expect.stringContaining("commons.wikimedia.org"),
    });
  });

  it("shows article image credits and places mobile related links after the article body", () => {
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
    const contentEnd = html.indexOf("</section>", contentStart);
    const mobileRelated = html.indexOf('class="editorial-related-mobile container-shell lg:hidden"');

    expect(html).toContain("Kai Kemmann · CC BY-SA 4.0");
    expect(html).toContain('href="https://creativecommons.org/licenses/by-sa/4.0/"');
    expect(html).toContain("Ảnh đã thu nhỏ và chuyển sang WebP");
    expect(mdfHtml).toContain("Ảnh đã thu nhỏ và chuyển sang WebP");
    expect(mobileRelated).toBeGreaterThan(contentEnd);
    expect(html).toContain('class="hidden lg:block"');
  });

  it("leaves articles without an editorial override untouched", () => {
    const original = makeArticle("bai-viet-khac");
    expect(applyArticleEditorial(original)).toBe(original);
    expect(getArticleFeaturedCaption("bai-viet-khac")).toBeNull();
  });
});
