import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { SupplierMediaGallery } from "@/components/catalog/SupplierMediaGallery";
import { getResponsiveCatalogueSrcSet } from "@/lib/catalog/responsive-media";

describe("supplier media gallery", () => {
  it("renders a single main image without a gallery control", () => {
    const html = renderToStaticMarkup(createElement(SupplierMediaGallery, { images: [
      { src: "/catalog/thumb.webp", originalUrl: "https://cms.mdftungphat.com/media/supplier/a/original.jpg", alt: "Texture", width: 1600, height: 800 },
    ] }));

    expect(html).toContain('src="https://cdn.mdftungphat.com/catalog/thumb.webp"');
    expect(html).toContain('alt="Texture"');
    expect(html).toContain("aspect-ratio:1600 / 800");
    expect(html).not.toContain("Mở thư viện");
    expect(html).not.toContain("original.jpg");
  });

  it("renders inline thumbnail selection for a multi-image gallery", () => {
    const source = readFileSync("components/catalog/SupplierMediaGallery.tsx", "utf8");

    expect(source).toContain("Chuyển đến ảnh");
    expect(source).toContain("image.thumbnailSrc || image.src");
    expect(source).toContain('aria-pressed={imageIndex === currentIndex}');
    expect(source).not.toContain("createPortal(");
    expect(source).not.toContain('role="dialog"');
    expect(source).toContain("dedupeGalleryImages");
    expect(source).toContain('fetchPriority="high"');
  });

  it("uses verified responsive CDN derivatives without an image optimization endpoint", () => {
    const srcSet = getResponsiveCatalogueSrcSet("/catalog/thanh-thuy/0330-mw-ambassador-1600w-f9875836c598.webp");

    expect(srcSet).toContain("0330-mw-ambassador-480w-7d6867074886.webp 480w");
    expect(srcSet).toContain("0330-mw-ambassador-960w-34c8540ee6cf.webp 960w");
    expect(srcSet).toContain("0330-mw-ambassador-1600w-f9875836c598.webp 1600w");
    expect(srcSet).not.toContain("/_next/image");
  });
});
