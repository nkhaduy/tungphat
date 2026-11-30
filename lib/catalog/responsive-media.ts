import manifest from "@/data/catalog-media-manifest.json";
import { resolveMediaUrl } from "@/lib/media";

type ResponsiveAsset = { logicalPath: string };
type ResponsiveVariant = { path: string; width: number };

const variantsBySource = (() => {
  const variants = new Map<string, ResponsiveVariant[]>();
  for (const { logicalPath } of (manifest as { entries: ResponsiveAsset[] }).entries) {
    const match = logicalPath.match(/^(.*)-(\d+)w-[a-f\d]+\.webp$/iu);
    if (!match) continue;
    const source = `${match[1]}-1600w-`;
    const entries = variants.get(source) ?? [];
    entries.push({ path: logicalPath, width: Number(match[2]) });
    variants.set(source, entries);
  }
  return variants;
})();

export function getResponsiveCatalogueSrcSet(source: string): string | undefined {
  let pathname = source;
  try {
    pathname = new URL(source).pathname;
  } catch {
    // Public media references may be site-relative.
  }
  const match = pathname.replace(/^\/+/, "").match(/^(.*)-1600w-[a-f\d]+\.webp$/iu);
  if (!match) return undefined;
  const variants = variantsBySource.get(`${match[1]}-1600w-`);
  if (!variants?.length) return undefined;
  return variants
    .toSorted((left, right) => left.width - right.width)
    .map(({ path, width }) => `${resolveMediaUrl(`/${path}`)} ${width}w`)
    .join(", ");
}
