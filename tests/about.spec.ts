import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() =>
    localStorage.setItem("huda-age-gate", JSON.stringify({ expiresAt: Date.now() + 60_000 })),
  );
});

test("khách truy cập xem app shell và đầy đủ nội dung Về HUDA từ static route", async ({
  page,
}) => {
  const response = await page.goto("/ve-huda/");

  expect(response?.ok()).toBe(true);
  await expect(page).toHaveURL(/\/ve-huda\/$/);
  await expect(page.getByRole("heading", { level: 1, name: "Về HUDA" })).toBeVisible();
  await expect(page.getByRole("heading", { level: 2, name: "Lịch sử hình thành" })).toBeVisible();
  await expect(page.getByRole("heading", { level: 3 })).toHaveText([
    "Dấu mốc",
    "Giá trị",
    "Định vị",
  ]);
  await expect(page.getByRole("contentinfo")).toContainText(
    "Nội dung dành cho người từ đủ 18 tuổi trở lên",
  );
  await page.getByRole("banner").getByRole("link", { name: "HUDA — trang chủ" }).click();
  await expect(page).toHaveURL("/");
});

test("menu mobile hỗ trợ bàn phím, Escape và khôi phục focus", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/ve-huda/");

  const trigger = page.getByRole("button", { name: "Mở menu" });
  await trigger.focus();
  await page.keyboard.press("Enter");
  const menu = page.getByRole("dialog", { name: "Menu chính" });
  await expect(menu).toBeVisible();
  await expect(page.getByRole("button", { name: "Đóng menu" })).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(menu.getByRole("link", { name: "Tìm điểm bán" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("button", { name: "Đóng menu" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog", { name: "Menu chính" })).toBeHidden();
  await expect(trigger).toBeFocused();
});

test("trang Về HUDA không có lỗi accessibility nghiêm trọng", async ({ page }) => {
  await page.goto("/ve-huda/");
  const results = await new AxeBuilder({ page }).analyze();
  expect(
    results.violations.filter(({ impact }) => impact === "critical" || impact === "serious"),
  ).toEqual([]);
});
