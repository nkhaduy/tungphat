import type { Metadata } from "next";
import type { ContentEntry } from "@/lib/content";
import type { ArticleFrontmatter, ProductFrontmatter, ProjectFrontmatter, ServicePageFrontmatter } from "@/lib/content-schema";
import { resolveMediaUrl } from "@/lib/media";
import { getLocalSeoCopy } from "@/lib/local-seo";
import { absolutePageUrl, createPageMetadata } from "@/lib/seo";
import { createSocialImage } from "@/lib/social-images";

type SeoEntry = ContentEntry<ArticleFrontmatter | ProductFrontmatter | ProjectFrontmatter | ServicePageFrontmatter>;

// Keep production search snippets stable while moving the static site host.
const liveSeoMigrationBaseline: Record<string, { title: string; description: string }> = {
  "/bai-viet/chuan-bi-file-cnc": {
    title: "File CNC gỗ: Bản vẽ CAD và đường gia công | Tùng Phát",
    description: "Phân biệt bản vẽ CAD và chương trình gia công CNC; kiểm tra đơn vị, đường bao, lỗ, rãnh, mặt chuẩn và các lỗi hình học trước khi cắt ván.",
  },
  "/bai-viet/go-ghep-la-gi": {
    title: "Gỗ ghép thanh: cấu tạo, cách ghép và ứng dụng | Tùng Phát",
    description: "Tìm hiểu cấu tạo gỗ ghép thanh, ghép cạnh và finger joint; cách đọc bề mặt, giới hạn sử dụng và điểm cần kiểm tra khi chọn tấm.",
  },
  "/bai-viet/mdf-thuong-va-chong-am": {
    title: "MDF thường và MDF chống ẩm: cách chọn | Tùng Phát",
    description: "So sánh MDF thường và MDF chống ẩm theo cấu tạo, môi trường sử dụng, lớp phủ và cạnh ván; chống ẩm không đồng nghĩa chống nước.",
  },
};

export function resolveContentMetadataCopy(
  entry: Pick<SeoEntry, "seoTitle" | "seoDescription">,
  path: string,
) {
  const normalizedPath = path.replace(/\/$/u, "");
  return liveSeoMigrationBaseline[normalizedPath] ?? {
    title: entry.seoTitle,
    description: entry.seoDescription,
  };
}

export function createContentMetadata(entry: SeoEntry, path: string): Metadata {
  const localCopy = getLocalSeoCopy(entry.slug);
  const contentCopy = resolveContentMetadataCopy(entry, path);
  const image = resolveMediaUrl(entry.ogImage || entry.featuredImage);
  const metadata = entry.ogImage ? entry.mediaMetadata?.ogImage : entry.mediaMetadata?.featuredImage;
  const socialImage = createSocialImage({ url: image, alt: entry.featuredImageAlt, width: metadata?.width, height: metadata?.height, type: metadata?.type });
  const base = createPageMetadata({
    title: localCopy?.title ?? contentCopy.title,
    description: localCopy?.description ?? contentCopy.description,
    path,
    noIndex: entry.noindex || entry.draft,
    socialImages: [socialImage],
  });
  return {
    ...base,
    alternates: { canonical: absolutePageUrl(entry.canonical || path) },
  };
}
