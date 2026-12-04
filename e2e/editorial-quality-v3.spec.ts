import { expect, test } from "@playwright/test";

const quoteAuditRoutes = [
  "/",
  "/gia-cong-cnc/",
  "/san-pham/",
  "/go-ghep/",
  "/go-ghep-cao-su/",
  "/go-ghep-tram/",
  "/van-mdf/",
  "/mdf-chong-am/",
  "/acrylic/",
  "/thuong-hieu/ba-thanh/",
  "/catalogue/ba-thanh/melamine/",
  "/catalogue/ba-thanh/melamine/bt04/",
  "/ma-mau-melamine/ba-thanh/",
  "/lien-he/",
  "/bai-viet/",
  "/bai-viet/go-ghep-la-gi/",
  "/bai-viet/chuan-bi-file-cnc/",
  "/bai-viet/mdf-thuong-va-chong-am/",
  "/bao-gia/",
];

const articlePaths = [
  "/bai-viet/go-ghep-la-gi/",
  "/bai-viet/chuan-bi-file-cnc/",
  "/bai-viet/mdf-thuong-va-chong-am/",
];

test("homepage restores the approved CNC description and links its quote action to /bao-gia/", async ({ page }) => {
  await page.goto("/");

  const cncSection = page.locator("#nang-luc-cnc");
  await expect(cncSection.getByText(
    "Tùng Phát nhận cắt ván theo kích thước, gia công CNC và dán chỉ cạnh theo bản vẽ hoặc yêu cầu của khách hàng, đáp ứng nhu cầu gia công vật liệu gỗ cho nhiều hạng mục nội thất.",
    { exact: true },
  )).toBeVisible();
  await expect(cncSection.getByRole("link", { name: "Gửi yêu cầu báo giá" })).toHaveAttribute("href", "/bao-gia/");
});

test("public quote links use /bao-gia/ while Zalo, phone, and email remain direct contact actions", async ({ page }) => {
  for (const path of quoteAuditRoutes) {
    const response = await page.goto(path);
    expect(response?.status(), path).toBe(200);
    const actions = await page.locator("a:visible").evaluateAll((anchors) => anchors.map((anchor) => ({
      label: (anchor as HTMLAnchorElement).innerText.replace(/\s+/gu, " ").trim(),
      href: (anchor as HTMLAnchorElement).getAttribute("href") ?? "",
    })).filter(({ label }) => /báo giá|nhận báo giá|yêu cầu báo giá|gửi yêu cầu báo giá|quote/iu.test(label)));

    for (const action of actions) {
      if (/zalo/iu.test(action.label)) {
        expect(action.href, `${path}: ${action.label}`).toMatch(/^https:\/\/zalo\.me\//u);
      } else if (/gọi|điện thoại/iu.test(action.label)) {
        expect(action.href, `${path}: ${action.label}`).toMatch(/^tel:/u);
      } else if (/email/iu.test(action.label)) {
        expect(action.href, `${path}: ${action.label}`).toMatch(/^mailto:/u);
      } else {
        expect(action.href, `${path}: ${action.label}`).toBe("/bao-gia/");
      }
    }
  }

  await page.goto("/");
  const floatingZalo = page.getByRole("link", { name: "Liên hệ Zalo", exact: true });
  await expect(floatingZalo).toHaveAttribute("href", "https://zalo.me/0909259160");
  await expect(page.locator('a[href="tel:+84909259160"]').first()).toHaveAttribute("href", "tel:+84909259160");
  await expect(page.locator('a[href^="mailto:"]').first()).toHaveAttribute("href", /^mailto:/u);
});

test("editorial articles use a single reading column, show inline photos, and retain mobile table scrolling", async ({ page }) => {
  for (const path of articlePaths) {
    const response = await page.goto(path);
    expect(response?.status(), path).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    await expect(page.locator(".editorial-sidebar")).toHaveCount(0);
    await expect(page.locator("#article-content .editorial-inline-toc .editorial-toc__desktop")).toHaveCount(1);

    const images = page.locator("#article-content img");
    expect(await images.count(), `${path} includes a lead image and in-body photography`).toBeGreaterThan(1);
    for (const image of await images.all()) {
      await expect(image).toHaveAttribute("alt", /\S/u);
      await image.scrollIntoViewIfNeeded();
      await expect.poll(() => image.evaluate((element) => (element as HTMLImageElement).complete && (element as HTMLImageElement).naturalWidth > 0)).toBe(true);
    }

    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", new RegExp(`${path.replace(/[.*+?^${}()|[\]\\]/gu, "\\$&")}$`));
    const schemas = await page.locator('script[type="application/ld+json"]').allTextContents();
    const schemaObjects = schemas.flatMap((value) => {
      const parsed = JSON.parse(value) as unknown;
      return Array.isArray(parsed) ? parsed as Array<Record<string, unknown>> : [parsed as Record<string, unknown>];
    });
    expect(schemaObjects.some((schema) => schema["@type"] === "Article")).toBe(true);
  }

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/bai-viet/mdf-thuong-va-chong-am/");
  const tableScroller = page.locator(".editorial-table-scroll").first();
  await expect(tableScroller).toHaveAttribute("tabindex", "0");
  const dimensions = await tableScroller.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
  if (dimensions.scrollWidth > dimensions.clientWidth) {
    await expect(tableScroller.locator("..").locator(".editorial-table-scroll-hint")).toContainText(/vuốt ngang/iu);
  }
});
