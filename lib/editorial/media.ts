import { resolveMediaUrl } from "@/lib/media";

type EditorialImageVariant = "featured" | "thumbnail";

const verifiedVariants: Record<string, Record<EditorialImageVariant, string>> = {
  "cnc-machine-woodshop.webp": {
    featured: "/images/editorial/photography/cnc-machine-woodshop.webp",
    thumbnail: "/images/editorial/photography/cnc-machine-woodshop-480.webp",
  },
  "go-ghep-cao-su.webp": {
    featured: "/sanpham-media/go-ghep-cao-su.webp",
    thumbnail: "/sanpham-media/go-ghep-cao-su-400.webp",
  },
  "mdf-chong-am.webp": {
    featured: "/sanpham-media/mdf-chong-am.webp",
    thumbnail: "/sanpham-media/mdf-chong-am-400.webp",
  },
  "cnc-service.webp": {
    featured: "/images/editorial/cnc-service.webp",
    thumbnail: "/images/editorial/cnc-service-480.webp",
  },
  "wood-panels.webp": {
    featured: "/images/editorial/wood-panels.webp",
    thumbnail: "/images/editorial/wood-panels-480.webp",
  },
  "vanchongam.webp": {
    featured: "/images/editorial/vanchongam.webp",
    thumbnail: "/images/editorial/vanchongam-480.webp",
  },
};

/** Use local WebP derivatives only when their source media was verified in-repo. */
export function resolveEditorialMedia(reference: string, variant: EditorialImageVariant) {
  const resolved = resolveMediaUrl(reference);
  const filename = new URL(resolved, "https://editorial-media.invalid").pathname.split("/").pop() ?? "";
  return verifiedVariants[filename]?.[variant] ?? resolved;
}
