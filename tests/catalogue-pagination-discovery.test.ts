import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import CataloguePage from "@/app/catalogue/page/[page]/page";

async function renderCataloguePage(page: number) {
  const element = await CataloguePage({
    params: Promise.resolve({ page: String(page) }),
  });
  return renderToStaticMarkup(createElement(() => element));
}

function paginationMarkup(markup: string) {
  const match = markup.match(
    /<nav aria-label="Các trang mã màu"[\s\S]*?<\/nav>/u,
  );
  expect(match).not.toBeNull();
  return match![0];
}

function paginationHrefs(markup: string) {
  return [...markup.matchAll(/<a\b[^>]*href="([^"]+)"/gu)].map(
    (match) => match[1],
  );
}

describe("catalogue pagination discovery", () => {
  it("links the first, last and bounded local page window without duplicate destinations", async () => {
    const nav = paginationMarkup(await renderCataloguePage(31));
    const hrefs = paginationHrefs(nav);

    expect(hrefs).toContain("/catalogue");
    expect(hrefs).toContain("/catalogue/page/61");
    for (const page of [29, 30, 32, 33]) {
      expect(hrefs).toContain(`/catalogue/page/${page}`);
    }
    expect(hrefs).not.toContain("/catalogue/page/28");
    expect(hrefs).not.toContain("/catalogue/page/34");
    expect(hrefs).not.toContain("/catalogue/page/1");
    expect(new Set(hrefs).size).toBe(hrefs.length);
    expect(hrefs.length).toBeLessThanOrEqual(10);
    expect(nav).toMatch(/aria-current="page"[^>]*>31<\/span>/u);
    expect(nav.match(/aria-current="page"/gu)).toHaveLength(1);
  });

  it("keeps catalogue page one on the hub and bounds the first and last page controls", async () => {
    const first = paginationMarkup(await renderCataloguePage(2));
    const last = paginationMarkup(await renderCataloguePage(61));

    expect(paginationHrefs(first)).toContain("/catalogue");
    expect(paginationHrefs(first)).toContain("/catalogue/page/3");
    expect(paginationHrefs(first)).toContain("/catalogue/page/61");
    expect(paginationHrefs(first)).not.toContain("/catalogue/page/1");
    expect(first).toMatch(/aria-current="page"[^>]*>2<\/span>/u);
    expect(first.match(/aria-current="page"/gu)).toHaveLength(1);

    expect(paginationHrefs(last)).toContain("/catalogue");
    expect(paginationHrefs(last)).toContain("/catalogue/page/60");
    expect(paginationHrefs(last)).not.toContain("/catalogue/page/62");
    expect(last).toMatch(/aria-current="page"[^>]*>61<\/span>/u);
    expect(last.match(/aria-current="page"/gu)).toHaveLength(1);
  });

  it("keeps the item range and adds a descriptive H2 before product card H3 headings", async () => {
    const markup = await renderCataloguePage(2);
    const h1Index = markup.indexOf("<h1");
    const rangeIndex = markup.indexOf(">Các mã 49–96 trong 2.910 mã màu.</p>");
    const h2Index = markup.indexOf(">Danh sách mã màu trên trang 2</h2>");
    const h3Index = markup.indexOf("<h3");

    expect(h1Index).toBeGreaterThanOrEqual(0);
    expect(rangeIndex).toBeGreaterThan(h1Index);
    expect(h2Index).toBeGreaterThan(rangeIndex);
    expect(h3Index).toBeGreaterThan(h2Index);
    expect(markup.match(/<h1\b/gu)).toHaveLength(1);
  });
});
