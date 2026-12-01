"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { resolveMediaUrl } from "@/lib/media";

type GalleryImage = {
  src: string;
  thumbnailSrc?: string;
  originalUrl?: string;
  alt: string;
  width?: number;
  height?: number;
  srcSet?: string;
};

export function dedupeGalleryImages(images: GalleryImage[]) {
  const seen = new Set<string>();
  return images.filter((image) => {
    const identity = image.src || image.thumbnailSrc || image.originalUrl;
    if (!identity || seen.has(identity)) return false;
    seen.add(identity);
    return true;
  });
}

export function SupplierMediaGallery({ images }: { images: GalleryImage[] }) {
  const uniqueImages = useMemo(() => dedupeGalleryImages(images), [images]);
  const [index, setIndex] = useState(0);
  const currentIndex = Math.min(index, Math.max(0, uniqueImages.length - 1));
  const current = uniqueImages[currentIndex];
  const first = uniqueImages[0];
  const aspectRatio = first?.width && first?.height ? `${first.width} / ${first.height}` : undefined;

  if (!current) return <div className="grid aspect-[1.55/1] place-items-center bg-[#eef1ed] text-sm font-medium text-slate-500">Ảnh đang cập nhật</div>;

  return (
    <div className="min-w-0">
      <div style={aspectRatio ? { aspectRatio } : undefined} className={`relative w-full overflow-hidden bg-[#f2f3ef] ${aspectRatio ? "" : "aspect-[1.45/1] sm:aspect-[1.55/1]"}`}>
        <picture className="absolute inset-0 block">
          {current.srcSet ? <source type="image/webp" srcSet={current.srcSet} sizes="(max-width: 1023px) 100vw, 56vw" /> : null}
          <img src={resolveMediaUrl(current.src)} alt={current.alt} width={current.width} height={current.height} sizes="(max-width: 1023px) 100vw, 56vw" loading="eager" fetchPriority="high" decoding="async" className="h-full w-full object-contain" />
        </picture>
      </div>
      {uniqueImages.length > 1 ? (
        <div aria-label="Ảnh sản phẩm" className="mt-3 flex snap-x gap-2 overflow-x-auto pb-1">
          {uniqueImages.map((image, imageIndex) => (
            <button
              key={image.src || image.thumbnailSrc || image.originalUrl}
              type="button"
              aria-label={`Chuyển đến ảnh ${imageIndex + 1}`}
              aria-pressed={imageIndex === currentIndex}
              onClick={() => setIndex(imageIndex)}
              className={`relative h-16 w-20 shrink-0 snap-start overflow-hidden rounded-md border-2 bg-[#f2f3ef] transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wood-500 sm:h-[4.5rem] sm:w-24 ${imageIndex === currentIndex ? "border-wood-500" : "border-transparent hover:border-slate-300"}`}
            >
              <Image src={resolveMediaUrl(image.thumbnailSrc || image.src)} alt="" fill loading="lazy" sizes="96px" className="object-cover" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
