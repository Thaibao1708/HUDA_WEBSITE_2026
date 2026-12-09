import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const routes = [
  [
    "Cảnh báo uống có trách nhiệm",
    "/uong-co-trach-nhiem/",
    "Uống có trách nhiệm",
    "Đã uống rượu bia, không lái xe.",
    "nguon-tham-khao",
    "Nguồn tham khảo",
  ],
  [
    "Chính sách quyền riêng tư",
    "/quyen-rieng-tu/",
    "Chính sách quyền riêng tư",
    "Biểu mẫu liên hệ là bản demo",
    "ban-do",
    "Google Maps",
  ],
  [
    "Điều khoản sử dụng",
    "/dieu-khoan/",
    "Điều khoản sử dụng",
    "Website dành cho người từ đủ 18 tuổi.",
    "noi-dung",
    "Sử dụng nội dung",
  ],
] as const;

for (const width of [1920, 768, 390]) {
  test(`ba trang pháp lý mở từ footer, tải lại và đọc được tại ${width}px`, async ({
    page,
  }, testInfo) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.addInitScript(() =>
      localStorage.setItem("huda-age-gate", JSON.stringify({ expiresAt: Date.now() + 60_000 })),
    );
    await page.goto("/ve-huda/");

    for (const [label, path, title, copy, fragment, section] of routes) {
      const link = page.getByRole("contentinfo").getByRole("link", { name: label, exact: true });
      await link.press("Enter");
      await expect(page).toHaveURL(path);
      expect((await page.reload())?.status()).toBe(200);
      const main = page.getByRole("main");
      await expect(main.getByRole("heading", { level: 1, name: title })).toBeVisible();
      await expect(page).toHaveTitle(`${title} | HUDA`);
      await expect(main.getByText("Bản dự thảo · Chưa được HUDA phê duyệt.")).toBeVisible();
      await expect(main.getByText(copy, { exact: false }).first()).toBeVisible();
      if (path === "/quyen-rieng-tu/")
        await expect(main.getByText(/từ khóa nằm trong URL/)).toBeVisible();
      const target = main.getByRole("heading", { name: section, exact: true });
      await main
        .getByRole("navigation", { name: "Mục lục" })
        .getByRole("link", { name: section, exact: true })
        .press("Enter");
      await expect(page).toHaveURL(`${path}#${fragment}`);
      await expect(target).toBeInViewport();
      await expect(target).toBeFocused();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
      const { violations } = await new AxeBuilder({ page }).analyze();
      expect(violations).toEqual([]);
      await target.evaluate((heading) => heading.blur());
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.screenshot({
        path: testInfo.outputPath(`${path.slice(1, -1)}.png`),
        fullPage: true,
      });
    }
  });
}
