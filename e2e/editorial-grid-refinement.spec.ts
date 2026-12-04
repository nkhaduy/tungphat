import { expect, test } from "@playwright/test";

test("article header, featured image, and body share one responsive reading column", async ({ page }) => {
  for (const width of [320, 390, 768, 1280, 1440, 1536]) {
    await page.setViewportSize({ width, height: 960 });
    const response = await page.goto("/bai-viet/chuan-bi-file-cnc/", { waitUntil: "networkidle" });
    expect(response?.status(), `${width}px article route`).toBe(200);

    const layout = await page.evaluate(() => {
      const rect = (selector: string) => {
        const element = document.querySelector(selector);
        if (!element) throw new Error(`Missing ${selector}`);
        const { left, right, width } = element.getBoundingClientRect();
        return { left, right, width };
      };
      return {
        title: rect(".editorial-header__title"),
        excerpt: rect(".editorial-header__excerpt"),
        metadata: rect(".editorial-header__metadata"),
        image: rect(".editorial-featured-media"),
        body: rect(".editorial-body"),
        hasSidebar: Boolean(document.querySelector(".editorial-sidebar")),
      };
    });

    for (const [name, box] of Object.entries({ excerpt: layout.excerpt, metadata: layout.metadata, image: layout.image, body: layout.body })) {
      expect(Math.abs(box.left - layout.title.left), `${width}px ${name} aligns with H1`).toBeLessThanOrEqual(1);
    }
    expect(layout.hasSidebar, `${width}px article has one reading column`).toBe(false);
    if (width >= 1280) {
      expect(layout.title.width, `${width}px H1 uses the reading column`).toBeGreaterThanOrEqual(790);
      expect(layout.title.width, `${width}px H1 stays within the intended measure`).toBeLessThanOrEqual(830);
      expect(layout.body.width, `${width}px article body stays in reading measure`).toBeGreaterThanOrEqual(790);
      expect(layout.body.width, `${width}px article body stays within the intended measure`).toBeLessThanOrEqual(830);
      await expect(page.locator(".editorial-toc__desktop")).toBeVisible();
    } else {
      await expect(page.locator(".editorial-toc__disclosure")).toBeVisible();
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
});
