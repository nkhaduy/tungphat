import { renderToStaticMarkup } from "react-dom/server";
import { createElement } from "react";
import { describe, expect, it } from "vitest";
import { ColorCodeSearch } from "@/components/catalog/ColorCodeSearch";
import { getBaThanhCodes } from "@/lib/catalog/ba-thanh";
import BaThanhMelamineHubPage from "@/app/ma-mau-melamine/ba-thanh/page";
import BaThanhCategoryPage from "@/app/ma-mau-melamine/ba-thanh/_views/category";
import BaThanhCodePage from "@/app/ma-mau-melamine/ba-thanh/_views/code";
import ThanhThuyBrandRoute from "@/app/thuong-hieu/thanh-thuy/page";
import { ThanhThuyCategoryPage } from "@/components/thanh-thuy/ThanhThuyCategory";
import { getThanhThuyCatalog } from "@/lib/thanh-thuy";

describe("Ba Thanh search-first layout", () => {
  it("renders search and group selectors before a demand-ranked grid", () => {
    const source = getBaThanhCodes();
    const records = [
      source.find((record) => record.displayName === "BT 01")!,
      source.find((record) => record.displayName === "BT 111")!,
    ];
    const markup = renderToStaticMarkup(
      createElement(ColorCodeSearch, {
        records,
        categoryOptions: [
          { slug: "van-go", label: "Vân gỗ" },
          { slug: "don-sac", label: "Đơn sắc" },
        ],
      }),
    );

    expect(markup).toContain("Tìm mã BT 111 hoặc SC 020M");
    expect(markup.indexOf(">Vân gỗ</button>")).toBeLessThan(
      markup.indexOf(">BT 111</h3>"),
    );
    expect(markup.indexOf(">BT 111</h3>")).toBeLessThan(
      markup.indexOf(">BT 01</h3>"),
    );
  });
});

describe("supplier hub first viewport", () => {
  it("renders Ba Thanh through the shared Catalogue search and filters", () => {
    const markup = renderToStaticMarkup(createElement(BaThanhMelamineHubPage));

    expect(markup).toContain('id="catalogue-search"');
    expect(markup).toContain('aria-label="Lọc theo thương hiệu"');
    expect(markup).toContain('aria-pressed="true" class="min-h-10 shrink-0 rounded px-4 text-sm font-semibold bg-forest-900 text-white">Ba Thanh');
    expect(markup).toContain("Mã màu Melamine Ba Thanh");
  });

  it("keeps Thanh Thuy search in the first content section", () => {
    const markup = renderToStaticMarkup(createElement(ThanhThuyBrandRoute));
    const firstSection = markup.slice(
      markup.indexOf("<section"),
      markup.indexOf("</section>") + "</section>".length,
    );

    expect(firstSection).toContain("Tìm tên hoặc mã Thanh Thuỳ");
  });

  it("renders Ba Thanh category routes through the shared Catalogue search", async () => {
    const page = await BaThanhCategoryPage({
      params: Promise.resolve({ category: "van-go" }),
    });
    const markup = renderToStaticMarkup(page);

    expect(markup).toContain('id="catalogue-search"');
    expect(markup).toContain('aria-pressed="true" class="min-h-10 shrink-0 rounded px-4 text-sm font-semibold bg-forest-900 text-white">Ba Thanh');
    expect(markup).toContain("Mã màu Melamine Ba Thanh · Vân gỗ");
  });

  it("keeps the Ba Thanh Khác landing limited to uncategorized codes", async () => {
    const page = await BaThanhCategoryPage({
      params: Promise.resolve({ category: "khac" }),
    });
    const markup = renderToStaticMarkup(page);

    expect(markup).toContain('aria-label="Bộ lọc đang chọn"');
    expect(markup).toContain("Khác");
    expect(markup).toContain("26 mã");
    expect(markup).not.toContain("260 mã màu");
  });

  it("links uncategorized Ba Thanh details to the matching shared Catalogue group", async () => {
    const record = getBaThanhCodes().find((item) => item.category === "khac")!;
    const page = await BaThanhCodePage({
      params: Promise.resolve({ code: record.slug }),
    });
    const markup = renderToStaticMarkup(page);

    expect(markup).toContain('href="/catalogue?supplier=ba-thanh&amp;material=melamine&amp;pattern=unclassified"');
  });

  it("keeps Thanh Thuy category search in the first content section", () => {
    const catalog = getThanhThuyCatalog();
    const category = catalog.categories.find(
      (item) => item.slug === "melamine",
    )!;
    const items = catalog.products.filter(
      (product) => product.categorySlug === category.slug,
    );
    const markup = renderToStaticMarkup(
      createElement(ThanhThuyCategoryPage, {
        category,
        items,
        zaloUrl: "https://zalo.me/0909259160",
      }),
    );
    const firstSection = markup.slice(
      markup.indexOf("<section"),
      markup.indexOf("</section>") + "</section>".length,
    );

    expect(firstSection).toContain("Tìm tên hoặc mã Thanh Thuỳ");
  });
});
