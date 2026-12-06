import { describe, expect, it } from "vitest";
import { buildCatalogueBreadcrumbs } from "@/lib/catalog/breadcrumbs";

describe("catalogue breadcrumbs", () => {
  it("uses the same home, catalogue and current-page trail for UI and structured data", () => {
    const trail = buildCatalogueBreadcrumbs({ label: "Mã màu Melamine Thanh Thùy", path: "/catalogue/thanh-thuy/melamine/" });

    expect(trail.visible).toEqual([
      { label: "Trang chủ", href: "/" },
      { label: "Mã màu", href: "/catalogue/" },
      { label: "Mã màu Melamine Thanh Thùy" },
    ]);
    expect(trail.structured).toEqual([
      { name: "Trang chủ", path: "/" },
      { name: "Mã màu", path: "/catalogue/" },
      { name: "Mã màu Melamine Thanh Thùy", path: "/catalogue/thanh-thuy/melamine/" },
    ]);
  });

  it("does not add a duplicate catalogue level on the catalogue root", () => {
    expect(buildCatalogueBreadcrumbs({ label: "Mã màu", path: "/catalogue/" })).toEqual({
      visible: [{ label: "Trang chủ", href: "/" }, { label: "Mã màu" }],
      structured: [{ name: "Trang chủ", path: "/" }, { name: "Mã màu", path: "/catalogue/" }],
    });
  });
});
