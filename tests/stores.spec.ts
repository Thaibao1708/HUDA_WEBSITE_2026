import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("store filters apply city and district and recover from the empty state", async ({ page }) => {
  expect((await page.goto("/tim-diem-ban/"))?.status()).toBe(200);
  await page.getByRole("button", { name: "Tôi đủ 18 tuổi" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Tìm điểm bán gần bạn" })).toBeFocused();
  const main = page.getByRole("main");
  const city = main.getByRole("combobox", { name: "Chọn tỉnh / thành phố" });
  const district = main.getByRole("combobox", { name: "Chọn quận / huyện" });
  const submit = main.getByRole("button", { name: "Tìm điểm bán", exact: true });
  const names = () => main.getByRole("article").getByRole("heading");
  await expect(names()).toHaveText([
    "WinMart & WinMart+",
    "Nhà phân phối Hoa Dung",
    "Nhà phân phối Nam Hưng",
    "Co.opmart",
  ]);
  const more = main.getByRole("button", { name: "Xem thêm điểm bán" });
  await expect(more).toBeVisible();
  await expect(more).toBeDisabled();
  await city.selectOption({ label: "Thành phố Đà Nẵng" });
  await district.selectOption({ label: "Hải Châu" });
  await submit.press("Enter");
  await expect(names()).toHaveText(["Nhà phân phối Hoa Dung"]);
  await expect(main.getByRole("status")).toHaveText("1 điểm bán — Thành phố Đà Nẵng, Hải Châu");
  await city.selectOption({ label: "Cà Mau" });
  await expect(district).toHaveValue("");
  await submit.click();
  await expect(names()).toHaveCount(0);
  await expect(more).toHaveCount(0);
  await expect(main.getByText(/Hiện chưa có thông tin điểm bán xác thực/)).toBeVisible();
  await expect(main.getByRole("link", { name: "Liên hệ với HUDA" })).toHaveAttribute(
    "href",
    "/lien-he/",
  );
  await city.selectOption({ label: "Tỉnh Quảng Trị" });
  await submit.click();
  await expect(names()).toHaveText(["Nhà phân phối Nam Hưng"]);
  await expect(main.getByRole("status")).toHaveText("1 điểm bán — Tỉnh Quảng Trị");
  await expect(main.getByText("0233 3852 735", { exact: true })).toBeVisible();
});

test("Maps loads only on request, matches every store and restores focus", async ({
  page,
  context,
}) => {
  const maps: URL[] = [];
  await context.route("https://www.google.com/maps**", (route) => {
    const url = new URL(route.request().url());
    if (url.searchParams.has("output")) maps.push(url);
    return route.fulfill({
      contentType: "text/html",
      body: "<html lang='vi'><title>Bản đồ thử nghiệm</title><main><button>Phóng to</button></main></html>",
    });
  });
  await page.goto("/tim-diem-ban/");
  await page.getByRole("button", { name: "Tôi đủ 18 tuổi" }).click();
  const main = page.getByRole("main");
  await expect(main.locator("iframe")).toHaveCount(0);
  expect(maps).toHaveLength(0);

  for (const [name, query, target, phone] of [
    [
      "Nhà phân phối Hoa Dung",
      "147 đường 3 Tháng 2, Hải Châu, TP. Đà Nẵng.",
      "destination",
      "0236 3820 935",
    ],
    [
      "Nhà phân phối Nam Hưng",
      "219 Lê Duẩn, Phường Nam Đông Hà, tỉnh Quảng Trị",
      "destination",
      "0233 3852 735",
    ],
    ["WinMart & WinMart+", "WinMart & WinMart+", "query", "0247 106 6866"],
    ["Co.opmart", "Co.opmart", "query", "1900 5555 68"],
  ]) {
    const trigger = main.getByRole("button", { name: `Mở bản đồ: ${name}` });
    await trigger.press("Enter");
    const dialog = page.getByRole("dialog", { name, exact: true });
    const close = dialog.getByRole("button", { name: "Đóng bản đồ", exact: true });
    await expect(close).toBeFocused();
    const directions = dialog.getByRole("link", { name: "Chỉ đường" });
    await expect(dialog.getByTitle(`Bản đồ: ${name}`)).toBeVisible();
    await expect.poll(() => maps.at(-1)?.searchParams.get("q")).toBe(query);
    await expect(dialog.getByText(phone, { exact: true })).toBeVisible();
    const href = new URL((await directions.getAttribute("href"))!);
    expect(href.origin).toBe("https://www.google.com");
    expect(href.pathname).toBe(target === "query" ? "/maps/search/" : "/maps/dir/");
    expect(href.searchParams.get(target)).toBe(query);
    expect(href.searchParams.get("api")).toBe("1");
    await expect(directions).toHaveAttribute("target", "_blank");
    await expect(dialog.getByTitle(`Bản đồ: ${name}`)).toHaveAttribute("inert", "");
    await page.keyboard.press("Tab");
    await expect(directions).toBeFocused();
    if (name === "Nhà phân phối Hoa Dung" || name === "WinMart & WinMart+") {
      const [popup] = await Promise.all([page.waitForEvent("popup"), directions.click()]);
      await expect(popup).toHaveURL(href.href);
      await popup.close();
      await close.focus();
    } else await page.keyboard.press("Shift+Tab");
    await page.keyboard.press("Shift+Tab");
    await expect(directions).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(close).toBeFocused();
    if (target === "query") await close.click();
    else await page.keyboard.press("Escape");
    await expect(trigger).toBeFocused();
    await expect(main.locator("iframe")).toHaveCount(0);
  }
});

for (const [width, height, mapWidth, mapHeight] of [
  [1920, 1080, 540, 640],
  [768, 1024, 560, 300],
  [390, 844, 342, 200],
]) {
  test(`locator and map fit ${width}px without axe violations`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.route("https://www.google.com/maps**", (route) =>
      route.fulfill({
        contentType: "text/html",
        body: "<html lang='vi'><title>Bản đồ thử nghiệm</title><main aria-label='Bản đồ thử nghiệm'>Bản đồ Hoa Dung</main></html>",
      }),
    );
    expect((await page.goto("/tim-diem-ban/"))?.status()).toBe(200);
    await page.getByRole("button", { name: "Tôi đủ 18 tuổi" }).click();
    const main = page.getByRole("main");
    await main.getByRole("heading", { level: 1 }).evaluate((node) => node.blur());
    const capture = async (name: string, fullPage = true) => {
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
      await page.screenshot({ path: testInfo.outputPath(`${name}-${width}.png`), fullPage });
      expect(
        (await new AxeBuilder({ page }).analyze()).violations.map(({ id, nodes }) => ({
          id,
          targets: nodes.map(({ target }) => target),
        })),
      ).toEqual([]);
    };
    for (const image of await main.locator("img:visible").all()) {
      await image.scrollIntoViewIfNeeded();
      await expect
        .poll(() => image.evaluate((node: HTMLImageElement) => node.naturalWidth))
        .toBeGreaterThan(0);
    }
    await page.evaluate(() => {
      window.scrollTo(0, 0);
      return document.fonts.ready;
    });
    await capture("stores");

    const trigger = main.getByRole("button", { name: "Mở bản đồ: Nhà phân phối Hoa Dung" });
    await trigger.click();
    const dialog = page.getByRole("dialog", { name: "Nhà phân phối Hoa Dung" });
    const map = dialog.getByTitle("Bản đồ: Nhà phân phối Hoa Dung");
    const box = await map.boundingBox();
    expect(box!.width).toBeCloseTo(mapWidth, 0);
    expect(box!.height).toBe(mapHeight);
    await capture("map", false);
    if (width === 390) {
      expect((await dialog.boundingBox())!.y).toBe(375);
      await page.setViewportSize({ width, height: 320 });
      const bottom = dialog.getByRole("button", { name: "Đóng", exact: true });
      await page.keyboard.press("Shift+Tab");
      await expect(bottom).toBeFocused();
      await page.keyboard.press("Tab");
      await expect(dialog.getByRole("button", { name: "Đóng bản đồ" })).toBeFocused();
      await bottom.click();
      await page.setViewportSize({ width, height });
    } else await page.keyboard.press("Escape");
    await expect(trigger).toBeFocused();
    await main
      .getByRole("combobox", { name: "Chọn tỉnh / thành phố" })
      .selectOption({ label: "Cà Mau" });
    await main.getByRole("button", { name: "Tìm điểm bán", exact: true }).click();
    await expect(
      main.getByRole("heading", { name: "Chưa có điểm bán trong khu vực này" }),
    ).toBeVisible();
    await capture("empty");
  });
}
