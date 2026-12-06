import type { BreadcrumbItem } from "@/lib/seo";

export type CatalogueBreadcrumb = { label: string; href?: string };

export function buildCatalogueBreadcrumbs(current: { label: string; path: string }): {
  visible: CatalogueBreadcrumb[];
  structured: BreadcrumbItem[];
} {
  const isCatalogueRoot = current.label === "Mã màu" && current.path === "/catalogue/";
  const visible: CatalogueBreadcrumb[] = [
    { label: "Trang chủ", href: "/" },
    ...(isCatalogueRoot
      ? [{ label: "Mã màu" }]
      : [{ label: "Mã màu", href: "/catalogue/" }, { label: current.label }]),
  ];
  const structured: BreadcrumbItem[] = [
    { name: "Trang chủ", path: "/" },
    { name: "Mã màu", path: "/catalogue/" },
    ...(!isCatalogueRoot ? [{ name: current.label, path: current.path }] : []),
  ];

  return { visible, structured };
}
