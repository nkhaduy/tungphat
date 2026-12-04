import { mkdir } from "node:fs/promises";
import { join } from "node:path";
import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const screenshotDirectory = join(process.cwd(), "output", "playwright");
const visualEvidenceDirectory = join(process.cwd(), "docs/seo/editorial-quality-correction/evidence/local");
const viewportWidths = [320, 390, 768, 1024, 1280, 1440, 1536];
const screenshotWidths = [390, 768, 1024, 1440];

async function expectNoHorizontalOverflow(page: Page, width: number) {
  await page.setViewportSize({ width, height: 900 });
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), { message: `No page overflow at ${width}px` }).toBe(true);
}

async function captureViewport(page: Page, name: string, width: number) {
  await page.setViewportSize({ width, height: 900 });
  await page.evaluate(() => window.scrollTo(0, 0));
  await mkdir(visualEvidenceDirectory, { recursive: true });
  await page.screenshot({ path: join(visualEvidenceDirectory, `${name}-${width}x900.jpeg`), type: "jpeg", quality: 86 });
}

function articlePathsFromSitemap(xml: string) {
  return [...xml.matchAll(/<loc>https?:\/\/[^<]*\/bai-viet\/([^/<]+)\/<\/loc>/gu)]
    .map((match) => `/bai-viet/${match[1]}/`);
}

function sitemapLastModifiedByPath(xml: string) {
  return new Map([...xml.matchAll(/<url>([\s\S]*?)<\/url>/gu)].flatMap((match) => {
    const path = match[1].match(/<loc>https?:\/\/[^/]+([^<]*)<\/loc>/u)?.[1];
    const lastModified = match[1].match(/<lastmod>([^<]+)<\/lastmod>/u)?.[1];
    return path && lastModified ? [[path, lastModified] as const] : [];
  }));
}

test("every published article uses the shared editorial layout and remains responsive", async ({ page, request }) => {
  const sitemapResponse = await request.get("/sitemap.xml");
  expect(sitemapResponse.ok()).toBe(true);
  const sitemapXml = await sitemapResponse.text();
  const paths = articlePathsFromSitemap(sitemapXml);
  expect(paths.length).toBeGreaterThan(0);
  const lastModifiedByPath = sitemapLastModifiedByPath(sitemapXml);
  for (const [path, lastModified] of [
    ["/bai-viet/chuan-bi-file-cnc/", "2026-12-04"],
    ["/bai-viet/go-ghep-la-gi/", "2026-12-04"],
    ["/bai-viet/mdf-thuong-va-chong-am/", "2026-12-04"],
  ]) {
    expect(lastModifiedByPath.get(path), `${path} sitemap lastmod`).toBe(lastModified);
  }

  const hydrationErrors: string[] = [];
  const pageErrors: string[] = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error" && /hydration|did not match|server rendered html/i.test(message.text())) hydrationErrors.push(message.text());
  });

  for (const path of paths) {
    const response = await page.goto(path, { waitUntil: "networkidle" });
    expect(response?.status(), path).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    const articleTitleTop = await page.getByRole("heading", { level: 1 }).evaluate((element) => element.getBoundingClientRect().top);
    const siteHeaderBottom = await page.locator(".site-header").evaluate((element) => element.getBoundingClientRect().bottom);
    expect(articleTitleTop, `${path} title clears the site header`).toBeGreaterThanOrEqual(siteHeaderBottom);
    const breadcrumbTop = await page.locator('.editorial-header nav[aria-label="Đường dẫn"]').evaluate((element) => element.getBoundingClientRect().top);
    expect(breadcrumbTop, `${path} breadcrumb clears the site header`).toBeGreaterThanOrEqual(siteHeaderBottom);
    await expect(page.locator(".editorial-header__excerpt")).not.toBeEmpty();
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", new RegExp(`${path.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`));
    await expect(page.locator('meta[property="og:title"]')).toHaveCount(1);
    await expect(page.locator('meta[property="og:description"]')).toHaveCount(1);
    await expect(page.locator('meta[property="og:image"]')).toHaveCount(1);
    await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(0);

    const schemaScripts = await page.locator('script[type="application/ld+json"]').allTextContents();
    const schemaObjects = schemaScripts.flatMap((value) => {
      const parsed = JSON.parse(value) as unknown;
      return Array.isArray(parsed) ? parsed as Array<Record<string, unknown>> : [parsed as Record<string, unknown>];
    });
    const articleSchema = schemaObjects.find((schema) => schema["@type"] === "Article");
    expect(articleSchema, `${path} Article schema`).toBeDefined();
    expect(articleSchema?.datePublished).toBeTruthy();
    expect(articleSchema?.dateModified).toBeTruthy();
    expect(schemaObjects.some((schema) => schema["@type"] === "BreadcrumbList")).toBe(true);
    expect(schemaScripts.join(" ")).not.toContain("FAQPage");

    const bodyHeadings = page.locator(".editorial-body h2[id], .editorial-body h3[id]");
    const headingIds = await bodyHeadings.evaluateAll((elements) => elements.map((element) => element.id));
    expect(new Set(headingIds).size, `${path} unique heading anchors`).toBe(headingIds.length);
    const desktopToc = page.locator(".editorial-toc__desktop");
    const mobileToc = page.locator(".editorial-toc__disclosure nav");
    if (headingIds.length) {
      await expect(desktopToc.locator("a")).toHaveCount(headingIds.length);
      await expect(mobileToc.locator("a")).toHaveCount(headingIds.length);
      for (const link of await desktopToc.locator("a").all()) {
        const href = await link.getAttribute("href");
        expect(href).toMatch(/^#[a-z0-9-]+$/u);
        await expect(page.locator(`[id="${href!.slice(1)}"]`)).toHaveCount(1);
      }
    } else {
      await expect(desktopToc).toHaveCount(0);
      await expect(mobileToc).toHaveCount(0);
    }

    const articleImages = page.locator("#article-content img");
    const featuredImage = page.locator(".editorial-featured-media img");
    await expect(featuredImage).toHaveAttribute("src", /^\/(?:images\/editorial|sanpham-media)\/.+\.webp$/u);
    await expect(featuredImage).toHaveAttribute("fetchpriority", "high");
    await expect.poll(() => featuredImage.evaluate((image) => image instanceof HTMLImageElement && image.complete && image.naturalWidth > 0)).toBe(true);
    for (const image of await articleImages.all()) {
      await expect(image).toHaveAttribute("alt");
      await image.scrollIntoViewIfNeeded();
      await expect.poll(() => image.evaluate((element) => element instanceof HTMLImageElement && element.complete && element.naturalWidth > 0)).toBe(true);
    }
    if (await page.locator(".editorial-featured-media").count()) {
      const box = await page.locator(".editorial-featured-media").boundingBox();
      expect(box?.height).toBeGreaterThan(0);
    }

    for (const width of viewportWidths) {
      await expectNoHorizontalOverflow(page, width);
      if (screenshotWidths.includes(width)) await captureViewport(page, path.split("/").filter(Boolean).join("-"), width);
      if (width <= 390) {
        for (const table of await page.locator(".editorial-table-scroll").all()) {
          await expect(table).toHaveAttribute("tabindex", "0");
          const dimensions = await table.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth, overflowX: getComputedStyle(element).overflowX }));
          if (dimensions.scrollWidth > dimensions.clientWidth) {
            expect(dimensions.overflowX).toMatch(/auto|scroll/u);
            const hint = table.locator("..").locator(".editorial-table-scroll-hint");
            await expect(hint).toBeVisible();
            await expect(hint).toContainText(/vuốt ngang/iu);
          }
        }
      }
    }

    if (headingIds.length) {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.evaluate(async () => {
        await document.fonts.ready;
        await new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
      });
      const disclosure = page.locator(".editorial-toc__disclosure");
      const summary = disclosure.locator("summary");
      await summary.focus();
      await page.keyboard.press("Enter");
      await expect(disclosure).toHaveAttribute("open", "");
      const firstLink = disclosure.locator("a").first();
      const targetId = (await firstLink.getAttribute("href"))!.slice(1);
      await firstLink.focus();
      await page.keyboard.press("Enter");
      await expect(page).toHaveURL(new RegExp(`#${targetId}$`));
      const headerBottom = await page.locator(".site-header").evaluate((element) => element.getBoundingClientRect().bottom);
      await expect
        .poll(() =>
          page.locator(`[id="${targetId}"]`).evaluate((element) => element.getBoundingClientRect().top),
        )
        .toBeGreaterThanOrEqual(headerBottom - 2);

      await page.setViewportSize({ width: 1280, height: 900 });
      await page.goto(path, { waitUntil: "networkidle" });
      const desktopToc = page.locator(".editorial-toc__desktop");
      await expect(page.locator(".editorial-sidebar")).toHaveCount(0);
      await expect(page.locator(".editorial-layout--without-sidebar")).toBeVisible();
      await expect(desktopToc).toBeVisible();
      expect(await desktopToc.evaluate((element) => getComputedStyle(element).position)).toBe("static");
      expect(await desktopToc.evaluate((element) => getComputedStyle(element).overflowY)).toBe("visible");
      expect(await desktopToc.evaluate((element) => getComputedStyle(element).padding)).toBe("0px");
    }

    if (path.endsWith("/chuan-bi-file-cnc/")) {
      await mkdir(screenshotDirectory, { recursive: true });
      for (const image of await articleImages.all()) {
        if (await image.getAttribute("loading") === "lazy") await image.scrollIntoViewIfNeeded();
      }
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.setViewportSize({ width: 1440, height: 1050 });
      await page.screenshot({ path: join(screenshotDirectory, "editorial-redesign-article-desktop.png"), fullPage: true });
      await page.setViewportSize({ width: 390, height: 844 });
      await page.screenshot({ path: join(screenshotDirectory, "editorial-redesign-article-mobile.png"), fullPage: true });
    }
  }

  expect(pageErrors).toEqual([]);
  expect(hydrationErrors).toEqual([]);

  const articleAxe = await new AxeBuilder({ page }).include(".editorial-header").include(".editorial-reading-section").withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
  expect(articleAxe.violations.filter((violation) => violation.impact === "serious" || violation.impact === "critical")).toEqual([]);
});

test("article listing uses real categories and crawlable article links", async ({ page }) => {
  const response = await page.goto("/bai-viet/", { waitUntil: "networkidle" });
  expect(response?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Kiến thức vật liệu và CNC");
  const listingTitleTop = await page.getByRole("heading", { level: 1 }).evaluate((element) => element.getBoundingClientRect().top);
  const siteHeaderBottom = await page.locator(".site-header").evaluate((element) => element.getBoundingClientRect().bottom);
  expect(listingTitleTop, "listing title clears the site header").toBeGreaterThanOrEqual(siteHeaderBottom);
  const breadcrumbTop = await page.locator('.editorial-listing-header nav[aria-label="Đường dẫn"]').evaluate((element) => element.getBoundingClientRect().top);
  expect(breadcrumbTop, "listing breadcrumb clears the site header").toBeGreaterThanOrEqual(siteHeaderBottom);
  const categoryLinks = page.locator(".editorial-category-nav a");
  const categorySections = page.locator(".editorial-category-section");
  const categoryCount = await categoryLinks.count();
  expect(categoryCount).toBeGreaterThan(0);
  await expect(categorySections).toHaveCount(categoryCount);
  for (const link of await categoryLinks.all()) {
    const href = await link.getAttribute("href");
    expect(href).toMatch(/^#chu-de-[a-z0-9-]+$/u);
    await expect(page.locator(`[id="${href!.slice(1)}"]`)).toHaveCount(1);
  }
  await expect(page.locator(".editorial-card h3 a")).not.toHaveCount(0);
  for (const image of await page.locator(".editorial-card__media img").all()) {
    await expect(image).toHaveAttribute("src", /^\/(?:images\/editorial\/.+-480|sanpham-media\/.+-400)\.webp$/u);
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate((element) => element instanceof HTMLImageElement && element.complete && element.naturalWidth > 0)).toBe(true);
  }
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/bai-viet\/$/u);
  await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(0);

  await mkdir(screenshotDirectory, { recursive: true });
  await page.screenshot({ path: join(screenshotDirectory, "editorial-redesign-listing-desktop.png"), fullPage: true });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.screenshot({ path: join(screenshotDirectory, "editorial-redesign-listing-mobile.png"), fullPage: true });
  for (const width of viewportWidths) {
    await expectNoHorizontalOverflow(page, width);
    if (screenshotWidths.includes(width)) await captureViewport(page, "bai-viet", width);
  }

  const listingAxe = await new AxeBuilder({ page }).include(".editorial-listing-header").include(".editorial-listing-main").withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
  expect(listingAxe.violations.filter((violation) => violation.impact === "serious" || violation.impact === "critical")).toEqual([]);
});

test("homepage CNC feature uses a real photograph with a short caption", async ({ page }) => {
  const response = await page.goto("/", { waitUntil: "networkidle" });
  expect(response?.status()).toBe(200);
  const feature = page.locator("figure").filter({ has: page.locator('img[src*="cnc-machine-woodshop.webp"]') });
  await expect(feature).toBeVisible();
  await expect(feature.locator("figcaption")).toHaveText("Ảnh minh họa máy CNC");
  await expect(page.getByText(
    "Tùng Phát nhận cắt ván theo kích thước, gia công CNC và dán chỉ cạnh theo bản vẽ hoặc yêu cầu của khách hàng, đáp ứng nhu cầu gia công vật liệu gỗ cho nhiều hạng mục nội thất.",
    { exact: true },
  )).toBeVisible();
  await expect(page.getByText(/Tùng Phát cắt ván thành hông, nóc, đáy và đợt kệ/)).toHaveCount(0);
  expect(await page.locator('img[src*="/images/cnc/"], img[src*="acrylic-kitchen-ai"]').count()).toBe(0);
  expect(await page.locator('figure img[src$=".svg"]').count()).toBe(0);

  for (const width of viewportWidths) {
    await expectNoHorizontalOverflow(page, width);
    if (screenshotWidths.includes(width)) await captureViewport(page, "homepage", width);
  }
  const featureAxe = await new AxeBuilder({ page }).include("figure").withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
  expect(featureAxe.violations.filter((violation) => violation.impact === "serious" || violation.impact === "critical")).toEqual([]);
});

test("Acrylic page uses real product photography instead of a drawn construction diagram", async ({ page }) => {
  const response = await page.goto("/acrylic/", { waitUntil: "networkidle" });
  expect(response?.status()).toBe(200);
  await expect(page.locator('img[src*="acrylic-panel-construction.svg"]')).toHaveCount(0);
  const photo = page.locator("main#noi-dung-chinh img").first();
  await expect(page.locator("main#noi-dung-chinh section.relative.isolate > img")).toHaveAttribute("fetchpriority", "high");
  await expect(photo).toHaveAttribute("alt", /Acrylic/u);
  await expect.poll(() => photo.evaluate((image) => (image as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  for (const width of viewportWidths) {
    await expectNoHorizontalOverflow(page, width);
    if (screenshotWidths.includes(width)) await captureViewport(page, "acrylic", width);
  }
});

test("CMS preview stays noindex and waits for a trusted draft", async ({ page }) => {
  const response = await page.goto("/cms-preview/", { waitUntil: "networkidle" });
  expect(response?.status()).toBe(200);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  await expect(page.getByText("Mở một nội dung trong CMS để xem bản nháp.")).toBeVisible();
  await expect(page.locator("[data-cms-preview='true']")).toHaveCount(0);
});

test("catalogue pagination headings follow a continuous hierarchy", async ({ page }) => {
  const response = await page.goto("/catalogue/page/2/", { waitUntil: "networkidle" });
  expect(response?.status()).toBe(200);
  const levels = await page.locator("main h1, main h2, main h3").evaluateAll((headings) => headings.map((heading) => Number(heading.tagName.slice(1))));
  expect(levels[0]).toBe(1);
  expect(levels).toContain(2);
  expect(levels.some((level, index) => index > 0 && level > levels[index - 1] + 1)).toBe(false);
});

test("CNC service pages explain distinct work scopes and cite technical sources", async ({ page }) => {
  const routes = [
    ["/gia-cong-cnc/", "Quy trình gia công CNC ván gỗ"],
    ["/cat-cnc-go/", "Đường bao, lỗ và rãnh trên chi tiết"],
    ["/gia-cong-cnc-mdf/", "Cốt ván, mặt phủ và cạnh sau gia công"],
  ] as const;
  for (const [path, sectionTitle] of routes) {
    const response = await page.goto(path, { waitUntil: "networkidle" });
    expect(response?.status(), path).toBe(200);
    await expect(page.getByRole("heading", { level: 2, name: sectionTitle })).toBeVisible();
    await expect(page.getByRole("heading", { level: 3, name: "Tài liệu kỹ thuật liên quan" })).toBeVisible();
    await expect(page.locator('a[href^="https://help.autodesk.com/"]').first()).toBeVisible();
  }
});

test("material landing pages expose technical sources without duplicating body citations", async ({ page }) => {
  const response = await page.goto("/van-mfc/", { waitUntil: "networkidle" });
  expect(response?.status()).toBe(200);
  const sources = page.getByRole("region", { name: "Tài liệu tham khảo" });
  await expect(sources).toBeVisible();
  await expect(sources.getByRole("link", { name: "Particleboard" })).toHaveAttribute("href", "https://www.compositepanel.org/products/particleboard/");
  await expect(sources.getByRole("link", { name: "Thermally fused laminates (TFL)" })).toBeVisible();
});

test("solid wood panel page uses the editorial layout and verified rubberwood image", async ({ page }) => {
  const response = await page.goto("/go-ghep/", { waitUntil: "networkidle" });
  expect(response?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1, name: "Gỗ ghép thanh tại Thủ Đức" })).toBeVisible();
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://gotungphat.com/go-ghep/");
  await expect(page.getByRole("heading", { level: 2, name: "Cấu tạo của gỗ ghép thanh" })).toBeVisible();
  await expect(page.getByRole("heading", { level: 2, name: "Ứng dụng của gỗ ghép trong nội thất" })).toBeVisible();
  const photo = page.getByRole("img", { name: "Tấm gỗ ghép cao su với các thanh gỗ và đường ghép cạnh" });
  await expect(photo).toBeVisible();
  await expect.poll(() => photo.evaluate((image) => (image as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  await expect(page.getByText("Bề mặt ván gỗ ghép cao su", { exact: true })).toBeVisible();
  await expect(page.getByText("Quy trình đặt hàng", { exact: true })).toHaveCount(0);
  await expect(page.getByText("Quy cách nên có khi hỏi hàng", { exact: true })).toHaveCount(0);
  await expect(page.locator("aside[aria-labelledby='material-consult-title']")).toHaveCount(0);
  const contactHeading = page.getByRole("heading", { level: 2, name: "Trao đổi về gỗ ghép thanh" });
  await expect(contactHeading).toBeVisible();
  const contactSection = contactHeading.locator("xpath=ancestor::section[1]");
  await expect(contactSection.getByRole("link", { name: "Gửi yêu cầu qua Zalo" })).toBeVisible();
  await expect(contactSection.locator('a[href^="tel:"]')).toBeVisible();
  const sources = page.getByRole("region", { name: "Tài liệu tham khảo" });
  await expect(sources.getByRole("link", { name: "Solid wood panels: technical data sheet" })).toHaveAttribute("href", "https://www.dataholz.eu/fileadmin/dataholz/media/baustoffe/Datenblaetter_en/swp_en_01.pdf");
});
