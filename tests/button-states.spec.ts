import { expect, test, type Locator, type Page } from "@playwright/test";

async function states(
  page: Page,
  control: Locator,
  property: string,
  colors: [string, string, string],
) {
  await page.mouse.move(0, 0);
  await expect(control).toHaveCSS(property, colors[0]);
  await control.hover();
  await expect(control).toHaveCSS(property, colors[1]);
  await page.mouse.down();
  try {
    await expect(control).toHaveCSS(property, colors[2]);
  } finally {
    await page.mouse.move(0, 0);
    await page.mouse.up();
  }
  await expect(control).toHaveCSS(property, colors[0]);
}

const filled = ["rgb(0, 122, 61)", "rgb(115, 115, 115)", "rgb(0, 0, 0)"] as const;

test("age gate has Figma fill and outline states without arrow icons", async ({ page }) => {
  await page.goto("/");
  const gate = page.getByRole("dialog", { name: "Xác nhận độ tuổi" });
  const adult = gate.getByRole("button", { name: "Tôi đủ 18 tuổi", exact: true });
  const minor = gate.getByRole("button", { name: "Tôi chưa đủ 18 tuổi", exact: true });
  await states(page, adult, "background-color", [...filled]);
  await states(page, minor, "background-color", [
    "rgba(0, 0, 0, 0)",
    "rgb(248, 247, 243)",
    "rgb(228, 228, 228)",
  ]);
  await expect(adult.locator("span")).toHaveCount(0);
  await expect(minor.locator("span")).toHaveCount(0);
});

test("header CTA and close variants use their own Figma states", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page.getByRole("button", { name: "Tôi đủ 18 tuổi" }).click();
  const header = page.locator("header").first();
  const store = header.getByRole("link", { name: "Tìm điểm bán" });
  await states(page, store, "background-color", [
    "rgb(255, 255, 255)",
    "rgb(63, 128, 95)",
    filled[0],
  ]);
  await expect(store.locator(".huda-arrow")).toHaveCSS("background-color", filled[0]);
  await states(page, header.getByRole("link", { name: "Liên hệ" }), "color", [
    "rgb(255, 255, 255)",
    "rgb(214, 214, 214)",
    filled[2],
  ]);

  await page.setViewportSize({ width: 390, height: 844 });
  await expect(store).toBeHidden();
  await header.getByRole("button", { name: "Tìm kiếm" }).click();
  const close = page.getByRole("button", { name: "Đóng tìm kiếm" });
  await states(page, close, "background-color", [filled[2], "rgb(11, 58, 42)", filled[2]]);
  await page.keyboard.press("Escape");
  await expect(header.getByRole("button", { name: "Tìm kiếm" })).toBeFocused();
});
