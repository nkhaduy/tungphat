import type { ContentEntry } from "@/lib/content";
import type { ArticleFrontmatter } from "@/lib/content-schema";
import { articleBodies } from "./article-bodies";

export type EditorialImageCaption = {
  text: string;
  credit?: string;
  license?: string;
  sourceUrl?: string;
  licenseUrl?: string;
};

type ArticleOverride = Pick<
  ArticleFrontmatter,
  "title" | "excerpt" | "seoTitle" | "seoDescription" | "featuredImage" | "featuredImageAlt"
> & { body: string; updatedAt: string };

export const articleEditorialOverrides: Record<string, ArticleOverride> = {
  "chuan-bi-file-cnc": {
    title: "Chuẩn bị file CNC gỗ: từ bản vẽ đến đường chạy dao",
    excerpt: "Bản vẽ cho biết hình dáng và kích thước chi tiết; CAM chuyển phần hình học đó thành đường gia công mà máy có thể chạy.",
    seoTitle: "Chuẩn bị file CNC gỗ: bản vẽ và đường gia công | Tùng Phát",
    seoDescription: "Phân biệt bản vẽ CAD với chương trình CNC, cách ghi đơn vị, đường bao, lỗ và rãnh để xưởng đọc đúng ý đồ gia công.",
    featuredImage: "/images/editorial/photography/cnc-machine-woodshop.webp",
    featuredImageAlt: "Ảnh minh họa máy CNC gia công ván gỗ",
    updatedAt: "2026-12-04",
    body: articleBodies["chuan-bi-file-cnc"],
  },
  "go-ghep-la-gi": {
    title: "Gỗ ghép thanh là gì? Cấu tạo, phân loại, ưu nhược điểm và ứng dụng",
    excerpt: "Gỗ ghép thanh được tạo từ những thanh gỗ tự nhiên ghép thành tấm rộng. Thớ gỗ, mắt gỗ và đường ghép vẫn hiện trên mặt ván; vật liệu thường được dùng làm mặt bàn, kệ và các chi tiết nội thất để lộ vân gỗ.",
    seoTitle: "Gỗ ghép thanh là gì? Cấu tạo và ứng dụng | Tùng Phát",
    seoDescription: "Tìm hiểu cấu tạo gỗ ghép thanh, ghép cạnh và finger joint, cách phân loại mặt gỗ, ưu nhược điểm và ứng dụng trong nội thất.",
    featuredImage: "/sanpham-media/go-ghep-cao-su.webp",
    featuredImageAlt: "Bề mặt tấm gỗ ghép cao su với các thanh gỗ và đường ghép rõ nét",
    updatedAt: "2026-12-04",
    body: articleBodies["go-ghep-la-gi"],
  },
  "mdf-thuong-va-chong-am": {
    title: "MDF thường và MDF chống ẩm: so sánh cấu tạo và ứng dụng",
    excerpt: "MDF thường dùng trong không gian khô; các dòng MDF chống ẩm được phân loại cho môi trường ẩm trong nhà theo tài liệu của nhà sản xuất. Cấu tạo lõi, lớp phủ và cạnh tấm quyết định cách vật liệu được dùng trong nội thất.",
    seoTitle: "MDF thường và MDF chống ẩm khác nhau thế nào? | Tùng Phát",
    seoDescription: "So sánh MDF thường và MDF chống ẩm theo cấu tạo, môi trường sử dụng, bề mặt và cạnh ván để chọn vật liệu nội thất phù hợp.",
    featuredImage: "/sanpham-media/mdf-chong-am.webp",
    featuredImageAlt: "Tấm MDF chống ẩm phủ trắng, để lộ lõi màu xanh ở cạnh cắt",
    updatedAt: "2026-12-04",
    body: articleBodies["mdf-thuong-va-chong-am"],
  },
};

const articleFeaturedCaptions: Record<string, EditorialImageCaption> = {
  "chuan-bi-file-cnc": {
    text: "Ảnh minh họa máy CNC",
    credit: "",
  },
  "go-ghep-la-gi": {
    text: "Bề mặt tấm gỗ ghép cao su",
    credit: "",
  },
  "mdf-thuong-va-chong-am": {
    text: "MDF chống ẩm lõi xanh",
    credit: "",
  },
};

export function applyArticleEditorial<T extends ContentEntry<ArticleFrontmatter>>(article: T): T {
  const override = articleEditorialOverrides[article.slug];
  if (!override) return article;
  return {
    ...article,
    ...override,
    ogImage: override.featuredImage,
    faq: [],
    body: override.body,
  };
}

export function getArticleFeaturedCaption(slug: string): EditorialImageCaption | null {
  return articleFeaturedCaptions[slug] ?? null;
}
