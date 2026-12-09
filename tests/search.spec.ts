import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { normalizeSearch } from "../app/tim-kiem/normalize";

const enter = async (page: Page, path: string) => {
  expect((await page.goto(path))?.status()).toBe(200);
  await page.getByRole("button", { name: "Tôi đủ 18 tuổi", exact: true }).click();
};

test("mở tìm kiếm bằng bàn phím, giữ focus trong bảng và trả focus khi Escape", async ({
  page,
}) => {
  await enter(page, "/ve-huda/");
  const opener = page.getByRole("button", { name: "Tìm kiếm", exact: true });
  await opener.focus();
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog", { name: "Tìm kiếm" });
  await expect(dialog.getByRole("searchbox")).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(dialog.getByRole("button", { name: "Đóng tìm kiếm" })).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(
    dialog.getByRole("link", { name: "Tin tức & hoạt động", exact: true }),
  ).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(dialog.getByRole("button", { name: "Đóng tìm kiếm" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(opener).toBeFocused();
});

test("tìm có dấu và không dấu từ overlay, giữ truy vấn khi tải lại", async ({ page }) => {
  await enter(page, "/ve-huda/");
  await page.getByRole("button", { name: "Tìm kiếm", exact: true }).click();
  const overlayInput = page.getByRole("dialog").getByRole("searchbox");
  await overlayInput.fill("HUẾ");
  await overlayInput.press("Enter");
  const results = page.getByRole("list", { name: "Kết quả tìm kiếm" });
  await expect(results.getByRole("link", { name: /HUDA ORIGINAL/ })).toBeVisible();
  const titles = await results.getByRole("heading").allTextContents();
  const input = page.getByRole("main").getByRole("searchbox");
  await input.fill("hue");
  await input.press("Enter");
  await expect(results.getByRole("heading")).toHaveText(titles);
  expect((await page.reload())?.status()).toBe(200);
  await expect(input).toHaveValue("hue");
  await expect(results.getByRole("heading")).toHaveText(titles);
  await results.getByRole("link", { name: /HUDA ORIGINAL/ }).click();
  await expect(page).toHaveURL("/san-pham/huda-original/");
});

test("chuẩn hóa Unicode, chữ đ, hoa/thường và truy vấn rỗng", () => {
  for (const [input, expected] of [
    ["Huế", "hue"],
    ["Hue\u0302\u0301", "hue"],
    ["ĐÀ   NẴNG đậm", "da nang dam"],
    [" \t\n ", ""],
    ["", ""],
  ]) {
    expect(normalizeSearch(input)).toBe(expected);
  }
});

test("phân trang sáu kết quả, lọc loại và mở đúng nguồn Về HUDA và Tin tức", async ({ page }) => {
  await enter(page, "/tim-kiem/?q=huda");
  const results = page.getByRole("list", { name: "Kết quả tìm kiếm" });
  const pager = page.getByRole("navigation", { name: "Phân trang" });
  await expect(results.getByRole("listitem")).toHaveCount(6);
  await expect(pager.getByRole("button", { name: "Trang trước" })).toBeDisabled();
  await pager.getByRole("button", { name: "Trang sau" }).press("Enter");
  await expect(pager.getByRole("button", { name: "Trang 2" })).toHaveAttribute(
    "aria-current",
    "page",
  );
  await expect(
    results.getByRole("link", { name: "Xem chi tiết: HUDA Ice Blast", exact: true }),
  ).toHaveAttribute("href", "/san-pham/huda-ice-blast/");
  await pager.getByRole("button", { name: "Trang sau" }).press("Enter");
  await expect(pager.getByRole("button", { name: "Trang 3" })).toHaveAttribute(
    "aria-current",
    "page",
  );
  await expect(pager.getByRole("button", { name: "Trang sau" })).toBeDisabled();
  const filters = page.getByRole("group", { name: "Loại nội dung" });
  await filters.getByRole("button", { name: "Câu chuyện" }).press("Enter");
  await expect(results.getByRole("listitem")).toHaveCount(3);
  await results.getByRole("link", { name: /Nhà máy Phú Bài/ }).click();
  await expect(page).toHaveURL("/ve-huda/#dinh-vi");
  await expect(page.getByRole("heading", { name: "Định vị" })).toBeInViewport();
  await page.goto("/tim-kiem/?q=ice+blast");
  await filters.getByRole("button", { name: "Tin tức" }).click();
  await expect(results.getByText("Tin tức", { exact: true })).toBeVisible();
  await results.getByRole("link", { name: /Ice Blast/i }).click();
  await expect(page).toHaveURL("/tin-tuc/huda-ice-blast-2018/");
  await page.goto("/tim-kiem/?q=ice+blast");
  await filters.getByRole("button", { name: "Sản phẩm", exact: true }).click();
  await results.getByRole("link", { name: "Xem chi tiết: HUDA Ice Blast", exact: true }).click();
  await expect(page.getByRole("heading", { level: 1, name: "HUDA Ice Blast" })).toBeVisible();
});

test("tìm mốc lịch sử Về HUDA và mở đúng mục từ gợi ý tablet", async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 1024 });
  await enter(page, "/tim-kiem/?q=2011+Carlsberg");
  await expect(page.getByRole("link", { name: /Xem chi tiết: Từ Huế/ })).toBeVisible();
  await page.getByRole("button", { name: "Tìm kiếm", exact: true }).click();
  await page
    .getByRole("navigation", { name: "Trang phổ biến" })
    .getByRole("link", { name: "Đậm tình miền Trung" })
    .click();
  await expect(page).toHaveURL("/ve-huda/#gia-tri");
  await expect(page.getByRole("heading", { name: "Giá trị", exact: true })).toBeInViewport();
});

test("hiển thị mặc định, không có kết quả và xóa từ khóa", async ({ page }) => {
  await enter(page, "/tim-kiem/");
  await expect(page.getByRole("heading", { name: "Nhập từ khóa để tìm kiếm" })).toBeVisible();
  const input = page.getByRole("main").getByRole("searchbox");
  await input.fill("zzzz-no-match");
  await input.press("Enter");
  await expect(page.getByRole("heading", { name: "Không tìm thấy kết quả phù hợp" })).toBeVisible();
  await page.getByRole("link", { name: "Xóa từ khóa" }).click();
  await expect(input).toHaveValue("");
  await expect(page).toHaveURL("/tim-kiem/");
});

test("đang tải, lỗi tải dữ liệu tĩnh và thử lại cùng truy vấn", async ({ page }) => {
  let aborted = false;
  let recovering = false;
  let failIndex!: () => void;
  const fault = new Promise<void>((resolve) => {
    failIndex = resolve;
  });
  await page.route("**/_next/static/chunks/*.js", async (route) => {
    if (recovering) return route.continue();
    const response = await route.fetch();
    if (!(await response.text()).includes("/images/search/brewery.webp"))
      return route.fulfill({ response });
    await fault;
    aborted = true;
    await route.abort();
  });
  await enter(page, "/tim-kiem/?q=huda");
  try {
    await expect(page.getByText("Đang tải kết quả…")).toBeVisible();
  } finally {
    failIndex();
  }
  await expect(page.getByRole("main").getByRole("alert")).toContainText(
    "Không thể tải kết quả lúc này",
    { timeout: 15_000 },
  );
  expect(aborted).toBe(true);
  recovering = true;
  await page.getByRole("button", { name: "Thử lại" }).click();
  await expect(page.getByRole("main").getByRole("searchbox")).toHaveValue("huda");
  await expect(page.getByRole("list", { name: "Kết quả tìm kiếm" })).toBeVisible();
});

for (const width of [390, 768, 1920]) {
  test(`ảnh, lưới và search overlay tại ${width}px`, async ({ page }, testInfo) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width, height: width === 390 ? 844 : 1080 });
    await enter(page, "/tim-kiem/?q=hue");
    const results = page.getByRole("list", { name: "Kết quả tìm kiếm" });
    const cards = results.getByRole("listitem");
    await expect(cards).toHaveCount(6);
    const [first, second] = await cards.evaluateAll((items) =>
      items.slice(0, 2).map((item) => {
        const card = item.getBoundingClientRect();
        const image = item.querySelector("img")!.getBoundingClientRect();
        return {
          x: card.x,
          width: card.width,
          y: card.y,
          imageWidth: image.width,
          imageBottom: image.bottom,
          copyTop: item.querySelector("div")!.getBoundingClientRect().top,
        };
      }),
    );
    expect(first.x).toBe(width === 1920 ? 240 : width === 768 ? 40 : 24);
    expect(first.width).toBe(width === 1920 ? 400 : width === 768 ? 688 : 342);
    expect(first.imageWidth).toBe(width === 768 ? 160 : first.width);
    if (width === 1920) {
      expect(second.y).toBe(first.y);
      expect(second.x).toBe(760);
    } else expect(second.y).toBeGreaterThan(first.y);
    if (width === 390) expect(first.copyTop).toBeGreaterThanOrEqual(first.imageBottom);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    for (const image of await results.locator("img").all()) {
      await image.scrollIntoViewIfNeeded();
      await expect
        .poll(() => image.evaluate((node: HTMLImageElement) => node.naturalWidth))
        .toBeGreaterThan(0);
    }
    await page.evaluate(() => {
      (document.activeElement as HTMLElement)?.blur();
      window.scrollTo(0, 0);
    });
    await page.screenshot({ path: testInfo.outputPath("results.png"), fullPage: true });
    const opener = page.getByRole("banner").getByRole("button", { name: "Tìm kiếm", exact: true });
    await opener.click();
    const dialog = page.getByRole("dialog", { name: "Tìm kiếm" });
    await expect(dialog.getByRole("searchbox")).toBeFocused();
    expect((await dialog.boundingBox())!.width).toBeLessThanOrEqual(width);
    const close = dialog.getByRole("button", { name: "Đóng tìm kiếm" });
    expect((await close.boundingBox())!.width).toBeGreaterThanOrEqual(44);
    expect(
      (await new AxeBuilder({ page }).include('dialog[aria-label="Tìm kiếm"]').analyze())
        .violations,
    ).toEqual([]);
    await page.screenshot({ path: testInfo.outputPath("overlay.png") });
    if (width === 390) await page.setViewportSize({ width, height: 320 });
    await page.keyboard.press("Shift+Tab");
    await page.keyboard.press("Shift+Tab");
    await expect(dialog.getByRole("link", { name: "Tin tức & hoạt động" })).toBeInViewport();
    await page.keyboard.press("Tab");
    await expect(close).toBeInViewport();
    await close.press("Enter");
    await expect(opener).toBeFocused();
  });
}
