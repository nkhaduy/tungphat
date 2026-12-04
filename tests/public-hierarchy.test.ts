import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("public SEO and UX hierarchy", () => {
  const page = readFileSync("app/page.tsx", "utf8");
  const hero = readFileSync("components/home/HomeHero.tsx", "utf8");
  const home = readFileSync("components/home/HomeContent.tsx", "utf8");

  it("keeps local material and CNC intent with two working actions", () => {
    expect(page).toContain("Tùng Phát | Ván gỗ công nghiệp & Gia công CNC tại Thủ Đức");
    expect(hero).toContain("Ván gỗ công nghiệp");
    expect(hero).toContain("và gia công CNC");
    expect(hero).not.toContain("gia công CNC tại Thủ Đức");
    expect(hero).toContain("DEFAULT_CATALOGUE_URL");
    expect(hero).toContain('href="/bao-gia/"');
    expect(hero).not.toContain("ZALO_URL");
  });

  it("separates materials, color codes and services", () => {
    for (const anchor of ['id="vat-lieu"', 'id="ma-mau"', 'id="nang-luc-cnc"', 'id="chi-nhanh"']) {
      expect(home).toContain(anchor);
    }
    expect(home).not.toContain('id="thuong-hieu"');
    expect(home).toContain("homeProductCards");
    expect(home).toContain("FeaturedColorCodes");
  });

  it("renders the floating Zalo action from the shared public shell", () => {
    const shell = readFileSync("components/site/SiteShell.tsx", "utf8");
    expect(shell).toContain("<FloatingZaloContact />");
    expect(shell).toContain("@/components/site/FloatingZaloContact");
    expect(page).not.toContain("floating-zalo fixed");
  });

  it("uses a working product menu and defers catalogue routes", () => {
    const header = readFileSync("components/site/SiteHeader.tsx", "utf8");
    const mobile = readFileSync("components/site/MobileNavigation.tsx", "utf8");
    expect(header).toContain('label: lang === "vi" ? "Sản phẩm"');
    expect(header).toContain('label: lang === "vi" ? "Mã màu"');
    expect(header).toContain('href: "/catalogue"');
    expect(header).toContain("prefetch: false");
    expect(header).toContain('href: "/catalogue"');
    expect(mobile).toContain("item.children?.length");
  });

  it("retains NAP, maps, privacy and conversion links in the footer", () => {
    const footer = readFileSync("components/site/SiteFooter.tsx", "utf8");
    for (const value of ["MST", "Mở Maps", "Google Maps", "Nhận báo giá", "/bao-gia/", "Chính sách bảo mật"]) expect(footer).toContain(value);
    expect(footer).toContain('eventName="click_zalo"');
  });
});
