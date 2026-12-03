import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const adult = "Tôi đủ 18 tuổi";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("age gate requires a decision and remembers an adult for 30 days", async ({ page }) => {
  const gate = page.getByRole("dialog", { name: "Xác nhận độ tuổi" });
  await expect(gate).toBeVisible();
  await expect(page.getByTestId("hero-video")).toHaveCount(0);
  await expect(gate.getByRole("heading", { name: "Bạn đã đủ 18 tuổi chưa?" })).toBeVisible();
  await expect(gate.getByRole("button", { name: adult })).toBeFocused();
  await gate.getByRole("button", { name: adult }).click();
  await expect(gate.getByRole("heading", { name: "Cảm ơn bạn!" })).toBeVisible();
  await expect(gate).toBeHidden();
  await expect(page.getByRole("heading", { level: 1 })).toBeFocused();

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

test("direct entry to Về HUDA is gated, including after underage denial", async ({ page }) => {
  await page.goto("/ve-huda/");
  const gate = page.getByRole("dialog", { name: "Xác nhận độ tuổi" });
  await expect(gate).toBeVisible();
  await expect(page.getByRole("heading", { level: 1 })).toHaveCount(0);
  await page.goto("/");
  await page.getByRole("button", { name: "Tôi chưa đủ 18 tuổi" }).click();
  await page.goto("/ve-huda/");
  await expect(gate.getByRole("link", { name: "Rời khỏi website" })).toBeVisible();
  await expect(page.getByRole("heading", { level: 1 })).toHaveCount(0);
});

test("age gate stays modal and scrollable in a short viewport", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 360 });
  const gate = page.getByRole("dialog", { name: "Xác nhận độ tuổi" });
  await expect(page.locator("dialog:modal")).toHaveCount(1);
  expect(await gate.evaluate((el) => {
    el.scrollTop = 0;
    return el.querySelector("section")!.getBoundingClientRect().top;
  })).toBeGreaterThanOrEqual(0);
  await page.keyboard.press("Escape");
  await expect(gate).toBeVisible();
});

test("underage decision is tab-scoped and shows exit lock", async ({ page, context }) => {
  await page.getByRole("button", { name: "Tôi chưa đủ 18 tuổi" }).click();
  await expect(page.getByRole("heading", { name: "Rất tiếc, bạn chưa thể truy cập" })).toBeVisible();
  const exit = page.getByRole("link", { name: "Rời khỏi website" });
  await expect(exit).toHaveAttribute("href", "https://www.google.com/");
  await expect(exit).toBeFocused();
  await expect(page.getByTestId("hero-video")).toHaveCount(0);
  expect(await page.evaluate(() => sessionStorage.getItem("huda-underage"))).toBe("true");
  expect(await page.evaluate(() => localStorage.getItem("huda-age-gate"))).toBeNull();

  const otherTab = await context.newPage();
  await otherTab.goto("/");
  await expect(otherTab.getByRole("heading", { name: "Bạn đã đủ 18 tuổi chưa?" })).toBeVisible();
  await page.reload();
  await expect(page.getByRole("heading", { name: "Rất tiếc, bạn chưa thể truy cập" })).toBeVisible();
});

test("age gate keyboard flow stays inside dialog", async ({ page }) => {
  const gate = page.getByRole("dialog", { name: "Xác nhận độ tuổi" });
  await page.keyboard.press("Shift+Tab");
  await expect(gate.getByRole("button", { name: "Tôi chưa đủ 18 tuổi" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(gate.getByRole("button", { name: adult })).toBeFocused();
});

test("age decisions still work when browser storage is blocked", async ({ page }) => {
  await page.addInitScript(() => {
    for (const key of ["localStorage", "sessionStorage"]) {
      Object.defineProperty(window, key, { get: () => { throw new DOMException("Blocked", "SecurityError"); } });
    }
  });
  await page.reload();
  await page.getByRole("button", { name: "Tôi chưa đủ 18 tuổi" }).click();
  await expect(page.getByRole("link", { name: "Rời khỏi website" })).toBeFocused();
  await page.reload();
  await page.getByRole("button", { name: adult }).click();
  await expect(page.getByRole("heading", { level: 1 })).toBeFocused();
});

test("home exposes Figma sections and accessible video controls", async ({ page }) => {
  await page.getByRole("button", { name: adult }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Đậm tình miền Trung" })).toBeVisible();
  for (const heading of ["Về HUDA", "Dấu mốc", "Câu chuyện", "Sản phẩm nổi bật", "Tin tức & hoạt động", "Tìm điểm bán gần bạn"]) {
    await expect(page.getByRole("heading", { name: heading })).toBeVisible();
  }

  const video = page.getByTestId("hero-video");
  await expect(video).toHaveJSProperty("muted", true);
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

test("reduced motion prevents autoplay but allows manual playback", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();
  await page.getByRole("button", { name: adult }).click();
  const video = page.getByTestId("hero-video");
  await expect(video).toHaveJSProperty("paused", true);
  await page.getByRole("button", { name: "Phát video" }).click();
  await expect(page.getByRole("button", { name: "Tạm dừng video" })).toBeVisible();
  await expect(video).toHaveJSProperty("paused", false);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect.poll(() => page.evaluate(() => matchMedia("(prefers-reduced-motion: reduce)").matches)).toBe(false);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(video).toHaveJSProperty("paused", true);
});

test("unavailable video leaves the hero usable", async ({ page }) => {
  await page.route("**/video/home-hero.mp4", (route) => route.abort());
  await page.getByRole("button", { name: adult }).click();
  const video = page.getByTestId("hero-video");
  await expect.poll(() => video.evaluate((element: HTMLVideoElement) => element.error?.code)).toBe(4);
  await expect(video).toHaveJSProperty("paused", true);
  await expect(page.getByRole("status").filter({ hasText: "Không thể phát video" })).toBeVisible();
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  const poster = await video.getAttribute("poster");
  expect((await page.request.get(poster!)).ok()).toBe(true);
});

test("home has no serious accessibility violations", async ({ page }) => {
  await page.getByRole("button", { name: adult }).click();
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations.filter(({ impact }) => impact === "critical" || impact === "serious")).toEqual([]);
});