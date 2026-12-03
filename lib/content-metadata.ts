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
    title: "Chuẩn bị file CNC gỗ: bản vẽ và đường gia công | Tùng Phát",
    description: "Từ bản vẽ CAD đến chương trình gia công CNC: tìm hiểu đơn vị đo, đường bao, lỗ, rãnh và cách chuẩn bị file cắt ván.",
  },
  "/bai-viet/go-ghep-la-gi": {
    title: "Gỗ ghép thanh là gì? Cấu tạo, phân loại và ứng dụng | Tùng Phát",
    description: "Tìm hiểu cách ghép cạnh và finger joint, cách phân loại bề mặt, loài gỗ thường dùng cùng ưu điểm và ứng dụng của gỗ ghép thanh.",
  },
  "/bai-viet/mdf-thuong-va-chong-am": {
    title: "MDF thường và MDF chống ẩm: cấu tạo và ứng dụng | Tùng Phát",
    description: "So sánh cấu tạo, bề mặt và ứng dụng của MDF thường và MDF chống ẩm; tìm hiểu cách lựa chọn theo môi trường sử dụng và hoàn thiện cạnh.",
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
