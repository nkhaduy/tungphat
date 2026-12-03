import { expect, test } from "@playwright/test";

test("Mã màu là liên kết trực tiếp tới catalogue và không mở dropdown thương hiệu", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/catalogue/");

  const navigation = page.getByRole("navigation", { name: "Điều hướng chính" });
  const catalogueLink = navigation.getByRole("link", { name: "Mã màu" });
  await expect(catalogueLink).toHaveAttribute("href", "/catalogue/");
  await catalogueLink.click();
  await expect(page).toHaveURL(/\/catalogue\/$/);
  await expect(
    navigation.getByRole("button", { name: "Mã màu" }),
  ).toHaveCount(0);
});

test("dropdown Sản phẩm mở bằng hover và đóng bằng Escape, giữ focus ở trigger", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");

  const trigger = page.getByRole("button", { name: "Sản phẩm" });
  await trigger.hover();
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator("#site-navigation-menu-sanpham").getByRole("link", { name: "Ván MDF – HDF", exact: true })).toBeVisible();
  await trigger.focus();
  await page.keyboard.press("ArrowDown");
  await expect(page.locator("#site-navigation-menu-sanpham").getByRole("link").first()).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await expect(trigger).toBeFocused();
});

test("dropdown Sản phẩm mở bằng bàn phím và trả focus về trigger khi Escape", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");

  const trigger = page.getByRole("button", { name: "Sản phẩm" });
  await trigger.focus();
  await page.keyboard.press("ArrowDown");
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator("#site-navigation-menu-sanpham").getByRole("link").first()).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await expect(trigger).toBeFocused();
});

test("chi tiết mã màu một ảnh bỏ metadata dư và chỉ hiện CTA Zalo", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/catalogue/thanh-thuy/melamine/0330/");

  await expect(page.getByRole("heading", { level: 1 })).toContainText("0330");
  await expect(page.locator("picture source")).toHaveAttribute("srcset", /480w.*960w.*1600w/);
  await expect(page.locator("picture img")).toHaveAttribute("fetchpriority", "high");
  await expect(page.locator("picture img")).not.toHaveAttribute("src", /_next\/image/);
  await expect(page.locator("#noi-dung-chinh").getByRole("link", { name: "Liên hệ Zalo" })).toBeVisible();
  await expect(page.getByText("Nguồn catalogue")).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Mở nguồn" })).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Sao chép mã" })).toHaveCount(0);
  await expect(page.getByText(/Màu trên màn hình có thể khác mẫu thật/)).toHaveCount(0);
  await expect(page.getByText("THANH THUỲ · MELAMINE")).toHaveCount(0);
  await expect(page.getByRole("button", { name: /Mở thư viện/ })).toHaveCount(0);
});

test("gallery nhiều ảnh đổi ảnh chính bằng thumbnail, không mở modal", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/catalogue/ba-thanh/melamine/bt04/");

  const thumbnails = page.getByRole("button", { name: /Chuyển đến ảnh/ });
  await expect(thumbnails).toHaveCount(2);
  await expect(page.getByRole("dialog", { name: /Thư viện ảnh/ })).toHaveCount(0);
  await thumbnails.nth(1).click();
  await expect(thumbnails.nth(1)).toHaveAttribute("aria-pressed", "true");
});

test("mobile bottom bar provides the branded Zalo contact on public product pages", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/van-mdf/");

  const contact = page.getByRole("navigation", { name: "Liên hệ nhanh" }).getByRole("link", { name: "Zalo" });
  await expect(contact).toBeVisible();
  await expect(contact).toHaveAttribute("href", "https://zalo.me/0909259160");
  await expect(contact.locator('img[src="/images/zalo-contact.png"]')).toHaveCount(1);
  await expect(page.locator(".floating-zalo")).toBeHidden();
});

test("mobile detail keeps its primary CTA and uses only the bottom-bar floating contact", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/catalogue/thanh-thuy/melamine/0330/");

  const primaryContact = page.locator("#noi-dung-chinh a[href*='zalo']");
  await expect(primaryContact).toBeInViewport();
  await expect(primaryContact).toContainText("Liên hệ Zalo");
  await expect(page.locator(".floating-zalo")).toBeHidden();
  await expect(page.getByRole("navigation", { name: "Liên hệ nhanh" }).getByRole("link", { name: "Zalo" })).toBeVisible();
});

test("floating Zalo stays available near the footer without covering footer links", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/catalogue/thanh-thuy/melamine/0330/");
  await page.locator("footer").scrollIntoViewIfNeeded();

  const floatingContact = page.locator(".floating-zalo");
  await expect(floatingContact).toBeVisible();
  const overlapsFooterLink = await floatingContact.evaluate((floating) => {
    const floatingRect = floating.getBoundingClientRect();
    return Array.from(document.querySelectorAll("footer a, footer button")).some((target) => {
      const targetRect = target.getBoundingClientRect();
      const visible = targetRect.width > 0 && targetRect.height > 0
        && targetRect.bottom > 0 && targetRect.top < window.innerHeight;
      return visible
        && floatingRect.left < targetRect.right
        && floatingRect.right > targetRect.left
        && floatingRect.top < targetRect.bottom
        && floatingRect.bottom > targetRect.top;
    });
  });
  expect(overlapsFooterLink).toBe(false);
});

test("responsive contact controls do not overlap or disappear at every required viewport", async ({
  page,
}) => {
  await page.goto("/catalogue/thanh-thuy/melamine/0330/");
  for (const width of [360, 390, 768, 1024, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    const documentWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(documentWidth, `horizontal overflow at ${width}px`).toBeLessThanOrEqual(width);

    const floatingContact = page.locator(".floating-zalo");
    const mobileActions = page.getByRole("navigation", { name: "Liên hệ nhanh" });
    if (width < 768) {
      await expect(floatingContact, `floating contact hidden at ${width}px`).toBeHidden();
      await expect(mobileActions, `mobile bar visible at ${width}px`).toBeVisible();
      await expect(mobileActions.getByRole("link", { name: "Zalo" })).toBeVisible();
      continue;
    }
    await expect(floatingContact, `floating contact at ${width}px`).toBeVisible();
    await expect(mobileActions, `mobile bar hidden at ${width}px`).toBeHidden();
    const overlapsPrimaryContact = async () => floatingContact.evaluate((floating) => {
      const primary = document.querySelector("#noi-dung-chinh a[href*='zalo']");
      if (!primary) return false;
      const floatingRect = floating.getBoundingClientRect();
      const primaryRect = primary.getBoundingClientRect();
      return floatingRect.left < primaryRect.right
        && floatingRect.right > primaryRect.left
        && floatingRect.top < primaryRect.bottom
        && floatingRect.bottom > primaryRect.top;
    });
    await expect.poll(overlapsPrimaryContact, {
      message: `floating contact overlaps detail CTA at ${width}px`,
    }).toBe(false);
  }
});

test("all supplier detail templates retain complete names, logos and useful fields", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  const samples = [
    { route: "/catalogue/thanh-thuy/melamine/0029/", logo: "Logo Thanh Thuỳ" },
    { route: "/catalogue/ba-thanh/melamine/bt04/", logo: "Logo Ba Thanh" },
    { route: "/catalogue/an-cuong/melamine/mfc-ms-01012-t/", logo: "Logo An Cường" },
    { route: "/catalogue/an-cuong/laminate/lf-dh019-srm/", logo: "Logo An Cường" },
  ];

  for (const sample of samples) {
    await page.goto(sample.route);
    const heading = page.getByRole("heading", { level: 1 });
    await expect(heading).toBeVisible();
    await expect(heading).not.toContainText("…");
    await expect(page.getByRole("img", { name: sample.logo })).toBeVisible();
    await expect(page.locator("#noi-dung-chinh").getByRole("link", { name: "Liên hệ Zalo" })).toBeVisible();
    await expect(page.getByText("Nguồn catalogue")).toHaveCount(0);
    await expect(page.getByText(/Chưa công bố|null|undefined/iu)).toHaveCount(0);
    const textOverflow = await heading.evaluate((element) => getComputedStyle(element).textOverflow);
    expect(textOverflow).not.toBe("ellipsis");
  }
});

test("floating Zalo is present across public route families and respects reduced motion", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  for (const route of [
    "/",
    "/catalogue/",
    "/catalogue/an-cuong/",
    "/catalogue/thanh-thuy/",
    "/catalogue/ba-thanh/",
    "/catalogue/page/2/",
    "/gia-cong-cnc/",
    "/bai-viet/chuan-bi-file-cnc/",
    "/lien-he/",
  ]) {
    await page.goto(route);
    const floatingContact = page.locator(".floating-zalo");
    await expect(floatingContact, `floating contact on ${route}`).toBeVisible();
    await expect(floatingContact).toHaveAttribute("href", "https://zalo.me/0909259160");
  }

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".floating-zalo")).toHaveCSS("animation-name", "none");

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.locator(".floating-zalo")).toBeHidden();
  await expect(page.getByRole("navigation", { name: "Liên hệ nhanh" })).toBeVisible();
});
