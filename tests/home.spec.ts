import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("age gate requires a decision and remembers an adult for 30 days", async ({ page }) => {
  const gate = page.getByRole("dialog", { name: "Xác nhận độ tuổi" });
  await expect(gate).toBeVisible();
  await expect(page.getByRole("main").locator("div[aria-hidden=true]").first()).toBeVisible();
  await expect(gate.getByRole("heading", { name: "Bạn đã đủ 18 tuổi?" })).toBeVisible();
  await expect(gate.getByRole("button", { name: "Tôi đã đủ 18 tuổi" })).toBeFocused();
  await gate.getByRole("button", { name: "Tôi đã đủ 18 tuổi" }).click();
  await expect(gate).toBeHidden();

  const stored = await page.evaluate(() => localStorage.getItem("huda-age-gate"));
  expect(stored).not.toBeNull();
  expect(JSON.parse(stored!).expiresAt - Date.now()).toBeGreaterThan(29 * 24 * 60 * 60 * 1000);
  await page.reload();
  await expect(gate).toBeHidden();
});

test("expired adult decision asks again", async ({ page }) => {
  await page.evaluate(() => localStorage.setItem("huda-age-gate", JSON.stringify({ expiresAt: Date.now() - 1 })));
  await page.reload();
  await expect(page.getByRole("dialog", { name: "Xác nhận độ tuổi" })).toBeVisible();
});

test("underage decision is tab-scoped and shows exit lock", async ({ page, context }) => {
  await page.getByRole("button", { name: "Tôi chưa đủ 18 tuổi" }).click();
  await expect(page.getByRole("heading", { name: "Rất tiếc, bạn chưa thể truy cập" })).toBeVisible();
  const exit = page.getByRole("link", { name: "Rời khỏi website" });
  await expect(exit).toHaveAttribute("href", "https://www.google.com/");
  await expect(exit).toBeFocused();
  expect(await page.evaluate(() => sessionStorage.getItem("huda-underage"))).toBe("true");
  expect(await page.evaluate(() => localStorage.getItem("huda-age-gate"))).toBeNull();

  const otherTab = await context.newPage();
  await otherTab.goto("/");
  await expect(otherTab.getByRole("heading", { name: "Bạn đã đủ 18 tuổi?" })).toBeVisible();
  await page.reload();
  await expect(page.getByRole("heading", { name: "Rất tiếc, bạn chưa thể truy cập" })).toBeVisible();
});

test("age gate keyboard flow stays inside dialog", async ({ page }) => {
  const gate = page.getByRole("dialog", { name: "Xác nhận độ tuổi" });
  await page.keyboard.press("Shift+Tab");
  await expect(gate.getByRole("button", { name: "Tôi chưa đủ 18 tuổi" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(gate.getByRole("button", { name: "Tôi đã đủ 18 tuổi" })).toBeFocused();
});

test("home exposes Figma sections and accessible video controls", async ({ page }) => {
  await page.getByRole("button", { name: "Tôi đã đủ 18 tuổi" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Đậm tình miền Trung" })).toBeVisible();
  for (const heading of ["Về HUDA", "Dấu mốc", "Câu chuyện", "Sản phẩm nổi bật", "Tin tức & hoạt động", "Tìm điểm bán gần bạn"]) {
    await expect(page.getByRole("heading", { name: heading })).toBeVisible();
  }

  const video = page.getByTestId("hero-video");
  await expect(video).toHaveAttribute("muted", "");
  await expect(video).toHaveAttribute("loop", "");
  await expect(video).toHaveAttribute("poster", /home-hero/);
  const play = page.getByRole("button", { name: "Tạm dừng video" });
  await play.click();
  await expect(page.getByRole("button", { name: "Phát video" })).toBeVisible();
  const mute = page.getByRole("button", { name: "Bật âm thanh" });
  await mute.click();
  await expect(page.getByRole("button", { name: "Tắt âm thanh" })).toBeVisible();
  await page.getByRole("button", { name: "Phát video" }).click();
  await expect(page.getByRole("button", { name: "Tạm dừng video" })).toBeVisible();
  await page.getByRole("button", { name: "Tắt âm thanh" }).click();
  await expect(page.getByRole("button", { name: "Bật âm thanh" })).toBeVisible();
});

test("reduced motion keeps hero video paused", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();
  await page.getByRole("button", { name: "Tôi đã đủ 18 tuổi" }).click();
  await expect(page.getByRole("button", { name: "Phát video" })).toBeVisible();
});

test("home has no serious accessibility violations", async ({ page }) => {
  await page.getByRole("button", { name: "Tôi đã đủ 18 tuổi" }).click();
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations.filter(({ impact }) => impact === "critical" || impact === "serious")).toEqual([]);
});