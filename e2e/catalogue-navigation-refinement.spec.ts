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

test("floating Zalo hiện trong public product page ngoài homepage", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/van-mdf/");

  const contact = page.getByRole("link", { name: "Liên hệ Zalo" });
  await expect(contact).toBeVisible();
  await expect(contact).toHaveAttribute("href", /zalo/iu);
});

test("floating Zalo nhường chỗ cho CTA chính khi CTA đang hiện trên mobile", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/catalogue/thanh-thuy/melamine/0330/");

  const primaryContact = page.locator("#noi-dung-chinh a[href*='zalo']");
  const floatingContact = page.locator(".floating-zalo");
  await expect(primaryContact).toBeInViewport();
  await expect(floatingContact).toHaveAttribute("aria-hidden", "true");
});
