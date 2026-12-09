import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("news filters respond to keyboard and recover from an empty result", async ({ page }) => {
  expect((await page.goto("/tin-tuc/"))?.status()).toBe(200);
  await page.getByRole("button", { name: "Tôi đủ 18 tuổi" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Hoạt động mới nhất" })).toBeFocused();
  const filters = page.getByRole("group", { name: "Lọc tin tức" });
  await expect(filters.getByRole("button", { name: "Tất cả" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  const featured = page.getByRole("heading", { name: "HUDA – Huế Wonderverse Music Fest 2026" });
  await expect(featured).toBeVisible();
  await filters.getByRole("button", { name: "Sự kiện" }).click();
  await expect(featured).toBeVisible();
  await expect(
    page.getByRole("link", { name: /Hành trình ý nghĩa HUDA trao quà Tết miền Trung/ }),
  ).toHaveCount(0);

  const community = filters.getByRole("button", { name: "Cộng đồng" });
  await community.focus();
  await page.keyboard.press("Enter");
  await expect(community).toHaveAttribute("aria-pressed", "true");
  await expect(community).toHaveCSS("outline-style", "solid");
  await expect(featured).toHaveCount(0);
  await expect(
    page.getByRole("link", { name: /Hành trình ý nghĩa HUDA trao quà Tết miền Trung/ }),
  ).toBeVisible();

  await page.keyboard.press("Tab");
  const updates = filters.getByRole("button", { name: "Tin mới" });
  await expect(updates).toBeFocused();
  await page.keyboard.press("Space");
  await expect(updates).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("status")).toContainText("Chưa có bài viết nào");
  await expect(page.getByRole("link", { name: "Về trang chủ", exact: true })).toHaveAttribute(
    "href",
    "/",
  );
  await filters.getByRole("button", { name: "Tất cả" }).click();
  await expect(featured).toBeVisible();
});

test("Mới nhất shows the latest matching article first and sorts the remaining cards", async ({
  page,
}) => {
  await page.goto("/tin-tuc/");
  await page.getByRole("button", { name: "Tôi đủ 18 tuổi" }).click();
  const sort = page.getByRole("combobox", { name: "Sắp xếp tin" });
  await sort.focus();
  await page.keyboard.press("End");
  await expect(sort).toHaveValue("latest");
  await expect(
    page.getByRole("region", { name: /Festival Huế 2024/ }).getByRole("link"),
  ).toHaveAttribute("href", "/tin-tuc/huda-festival-hue-2024/");
  await expect(page.getByRole("region", { name: "Danh sách tin" }).getByRole("heading")).toHaveText(
    [
      "Đại nhạc hội biển sôi động HUDA Beach Water Fest 2026",
      "HUDA – Huế Wonderverse Music Fest 2026",
      "Khuấy động mùa hè cùng Lễ hội bóng đá biển Huda",
      "Hành trình ý nghĩa HUDA trao quà Tết miền Trung",
      "Đại tiệc mùa hè bùng nổ HUDA Sun Carnival 2025",
      "Dòng bia HUDA Ice Blast chính thức ra mắt tại Huế 2018",
    ],
  );
  await page.getByRole("button", { name: "Cộng đồng" }).click();
  await expect(page.getByRole("region", { name: /quà Tết miền Trung/ })).toBeVisible();
  await expect(page.getByRole("region", { name: "Danh sách tin" })).toHaveCount(0);
});

test("featured story, related story and direct article refresh use static routes", async ({
  page,
}) => {
  await page.goto("/tin-tuc/");
  await page.getByRole("button", { name: "Tôi đủ 18 tuổi" }).click();
  const featured = page.getByRole("region", { name: "HUDA – Huế Wonderverse Music Fest 2026" });
  await expect(featured.getByRole("link")).toHaveCount(1);
  await featured.getByRole("link", { name: /Wonderverse.*Đọc bài viết/ }).press("Enter");
  const title = page.getByRole("heading", {
    level: 1,
    name: "HUDA Wonderverse 2026 Hòa nhịp cùng Cố đô",
  });
  await expect(title).toBeVisible();
  expect((await page.reload())?.status()).toBe(200);
  await expect(title).toBeVisible();
  await expect(page.getByRole("img", { name: /Wonderverse/ })).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Khi nhịp điệu hiện đại gặp sắc màu của Huế" }),
  ).toBeVisible();
  const related = page.getByRole("region", { name: "Bài viết liên quan" });
  await related.getByRole("link", { name: /Sun Carnival/ }).press("Enter");
  await expect(page.getByRole("heading", { level: 1, name: /Sun Carnival/ })).toBeVisible();
  await page
    .getByRole("navigation", { name: "Đường dẫn" })
    .getByRole("link", { name: "Tin tức & hoạt động" })
    .click();
  await expect(page.getByRole("heading", { level: 1, name: "Hoạt động mới nhất" })).toBeVisible();
  expect((await page.goto("/tin-tuc/khong-co-bai/"))?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Không tìm thấy trang" })).toBeVisible();
});

for (const [width, columns, coverHeight] of [
  [390, 1, 188],
  [768, 2, 400],
  [1920, 3, 777],
]) {
  test(`news layouts fit ${width}px and load the Figma images`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: 960 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/tin-tuc/");
    await page.getByRole("button", { name: "Tôi đủ 18 tuổi" }).click();
    const heading = page.getByRole("heading", { level: 1 });
    await expect(heading).toBeFocused();
    await heading.evaluate((el) => el.blur());
    const list = page.getByRole("region", { name: "Danh sách tin" });
    const cards = await list.getByRole("link").all();
    expect(cards).toHaveLength(6);
    const positions = await Promise.all(cards.map((card) => card.boundingBox()));
    expect(positions.filter((pos) => Math.abs(pos!.y - positions[0]!.y) < 32)).toHaveLength(
      columns,
    );
    if (columns === 1) {
      const image = await cards[0].locator("img").boundingBox();
      const copy = await cards[0].getByRole("heading").boundingBox();
      expect(image!.y + image!.height).toBeLessThan(copy!.y);
    }

    const capture = async (screen: string) => {
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
      for (const image of await page.getByRole("main").locator("img:visible").all()) {
        await image.scrollIntoViewIfNeeded();
        await expect
          .poll(() => image.evaluate((node: HTMLImageElement) => node.naturalWidth))
          .toBeGreaterThan(0);
      }
      await page.evaluate(() => {
        window.scrollTo(0, 0);
        return document.fonts.ready.then(() => undefined);
      });
      await page.screenshot({
        path: testInfo.outputPath(`${screen}-${width}.png`),
        fullPage: true,
      });
      const results = await new AxeBuilder({ page }).analyze();
      expect(
        results.violations.filter(({ impact }) => impact === "critical" || impact === "serious"),
      ).toEqual([]);
    };
    await capture("list");

    await page.getByRole("button", { name: "Tin mới" }).click();
    await expect(page.getByRole("heading", { name: "Chưa có bài viết nào" })).toBeVisible();
    await capture("empty");

    expect((await page.goto("/tin-tuc/huda-wonderverse-2026/"))?.status()).toBe(200);
    await expect(page.getByRole("img", { name: /Wonderverse/ })).toHaveCSS(
      "height",
      `${coverHeight}px`,
    );
    const related = page.getByRole("region", { name: "Bài viết liên quan" });
    await expect(related.getByRole("link")).toHaveCount(width === 768 ? 2 : 3);
    await capture("article");
  });
}
