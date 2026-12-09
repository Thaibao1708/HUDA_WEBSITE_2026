import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const demo = "Biểu mẫu chỉ là bản demo, không gửi hoặc lưu dữ liệu.";

test("contact demo validates every field and never transmits submissions", async ({ page }) => {
  expect((await page.goto("/lien-he/"))?.status()).toBe(200);
  await page.getByRole("button", { name: "Tôi đủ 18 tuổi" }).click();
  const main = page.getByRole("main");
  await expect(main.getByRole("heading", { level: 1, name: "Liên hệ với HUDA" })).toBeFocused();
  await expect(main.getByRole("link", { name: "hudasp@gmail.com" })).toHaveAttribute(
    "href",
    "mailto:hudasp@gmail.com",
  );
  await expect(main.getByText(demo, { exact: true }).filter({ visible: true })).toBeVisible();
  const name = main.getByRole("textbox", { name: "Họ và tên *" });
  const phone = main.getByRole("textbox", { name: "Số điện thoại *" });
  const email = main.getByRole("textbox", { name: "Email", exact: true });
  const message = main.getByRole("textbox", { name: "Nội dung *" });
  const consent = main.getByRole("checkbox", { name: /Tôi đồng ý/ });
  const submit = main.getByRole("button", { name: "Gửi liên hệ" });
  await name.fill("   ");
  await email.fill("invalid");
  await submit.press("Enter");
  for (const [control, error] of [
    [name, "Vui lòng nhập họ và tên"],
    [phone, "Vui lòng nhập số điện thoại"],
    [email, "Email chưa đúng định dạng"],
    [message, "Vui lòng nhập nội dung"],
    [consent, "Bạn cần đồng ý để hoàn tất demo"],
  ] as const) {
    await expect(control).toHaveAttribute("aria-invalid", "true");
    await expect(control).toHaveAccessibleDescription(error);
  }
  await expect(name).toBeFocused();
  await name.fill("Nguyễn An");
  await phone.fill("abc123");
  await submit.press("Enter");
  await expect(phone).toHaveAccessibleDescription("Số điện thoại chưa đúng định dạng");
  await expect(phone).toBeFocused();
  await phone.fill("+84 932 579579");
  await email.clear();
  await message.fill("Tôi muốn góp ý.");
  await main.getByRole("combobox", { name: "Chủ đề" }).selectOption({ label: "Góp ý" });
  await submit.press("Enter");
  await expect(consent).toBeFocused();
  await expect(message).toHaveValue("Tôi muốn góp ý.");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await consent.press("Space");
  const before = await page.evaluate(() => [
    JSON.stringify(localStorage),
    JSON.stringify(sessionStorage),
    document.cookie,
  ]);
  const linkTargets = new Set(
    await page
      .locator('a[href^="/"]')
      .evaluateAll((links) => links.map((link) => (link as HTMLAnchorElement).href)),
  );
  const sent: string[] = [];
  page.on("request", (request) => {
    // Ignore only same-origin framework link prefetches, never navigation or submission payloads.
    const url = new URL(request.url());
    if (
      url.origin === new URL(page.url()).origin &&
      !request.postData() &&
      !request.isNavigationRequest()
    ) {
      if (request.method() === "HEAD" && linkTargets.has(url.href)) return;
      if (
        request.method() === "GET" &&
        request.headers()["next-router-prefetch"] === "1" &&
        /\/__next\.[\w.-]+\.txt$/.test(url.pathname) &&
        [...url.searchParams.keys()].join() === "_rsc"
      )
        return;
    }
    sent.push(`${request.method()} ${request.url()}`);
  });
  await submit.press("Enter");
  const dialog = page.getByRole("dialog", { name: "Hoàn tất demo liên hệ" });
  const close = dialog.getByRole("button", { name: "Đóng" });
  const home = dialog.getByRole("link", { name: "Về trang chủ" });
  await expect(dialog.getByText(demo)).toBeVisible();
  await expect(close).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(home).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(close).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(submit).toBeFocused();
  await expect(message).toHaveValue("");
  await expect(consent).not.toBeChecked();
  expect(sent).toEqual([]);
  expect(
    await page.evaluate(() => [
      JSON.stringify(localStorage),
      JSON.stringify(sessionStorage),
      document.cookie,
    ]),
  ).toEqual(before);
});

for (const [width, height, popupWidth] of [
  [1920, 1080, 760],
  [768, 1024, 640],
  [390, 844, 342],
]) {
  test(`contact form and popup fit ${width}px and pass axe`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: "reduce" });
    expect((await page.goto("/lien-he/"))?.status()).toBe(200);
    await page.getByRole("button", { name: "Tôi đủ 18 tuổi" }).click();
    const main = page.getByRole("main");
    await expect(main.getByRole("heading", { level: 1 })).toBeFocused();
    await main.getByRole("heading", { level: 1 }).evaluate((node) => node.blur());
    const details = main.getByRole("region", { name: "Thông tin liên hệ" });
    const form = main.getByRole("form", { name: "Gửi yêu cầu cho HUDA" });
    const topicOptions = form.getByText("Góp ý / Hợp tác / Điểm bán / Khác", { exact: true });
    if (width === 390) await expect(topicOptions).toBeHidden();
    else await expect(topicOptions).toBeVisible();
    const detailsBox = (await details.boundingBox())!;
    const formBox = (await form.boundingBox())!;
    const nameBox = (await form.getByRole("textbox", { name: "Họ và tên *" }).boundingBox())!;
    const phoneBox = (await form.getByRole("textbox", { name: "Số điện thoại *" }).boundingBox())!;
    if (width === 390) expect(phoneBox.y).toBeGreaterThan(nameBox.y);
    else {
      expect(phoneBox.y).toBe(nameBox.y);
      expect(phoneBox.x).toBeGreaterThanOrEqual(nameBox.x + nameBox.width);
    }
    expect(detailsBox.x).toBe(width === 1920 ? 240 : width === 768 ? 40 : 24);
    expect(detailsBox.width).toBeCloseTo(width === 1920 ? 600 : width === 768 ? 688 : 342, 0);
    if (width === 1920) {
      expect(detailsBox.y).toBe(811);
      expect(formBox.x).toBeCloseTo(940, 0);
    } else expect(formBox.y).toBeGreaterThan(detailsBox.y + detailsBox.height);
    const art = main.locator('img[src$=".webp"]:visible');
    await expect(art).toHaveCount(width === 1920 ? 2 : 0);
    for (const image of await art.all()) {
      await expect
        .poll(() => image.evaluate((node: HTMLImageElement) => node.naturalWidth))
        .toBeGreaterThan(0);
    }
    const capture = async (state: string, fullPage = true) => {
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth === document.documentElement.clientWidth,
        ),
      ).toBe(true);
      await page.screenshot({ path: testInfo.outputPath(`${state}-${width}.png`), fullPage });
      expect(
        (await new AxeBuilder({ page }).analyze()).violations.map(({ id, nodes }) => ({
          id,
          targets: nodes.map(({ target }) => target),
        })),
      ).toEqual([]);
    };
    await page.evaluate(() => {
      window.scrollTo(0, 0);
      return document.fonts.ready;
    });
    await capture("contact");
    const submit = form.getByRole("button", { name: "Gửi liên hệ" });
    await submit.press("Enter");
    await expect(form.getByRole("status")).toBeVisible();
    await capture("contact-errors");
    await form.getByRole("textbox", { name: "Họ và tên *" }).fill("Nguyễn An");
    await form.getByRole("textbox", { name: "Số điện thoại *" }).fill("0932579579");
    await form.getByRole("textbox", { name: "Email", exact: true }).fill("an@example.com");
    await form.getByRole("textbox", { name: "Nội dung *" }).fill("Góp ý");
    await form.getByRole("checkbox", { name: /Tôi đồng ý/ }).check();
    await submit.click();
    const dialog = page.getByRole("dialog", { name: "Hoàn tất demo liên hệ" });
    await expect(dialog).toBeVisible();
    expect((await dialog.boundingBox())!.width).toBe(popupWidth);
    await capture("contact-popup", false);
    if (width === 390) {
      await page.setViewportSize({ width, height: 240 });
      await expect
        .poll(() => dialog.boundingBox().then((box) => box?.height))
        .toBeLessThanOrEqual(208);
      const home = dialog.getByRole("link", { name: "Về trang chủ" });
      await page.keyboard.press("Shift+Tab");
      await expect(home).toBeFocused();
      await expect(home).toBeInViewport({ ratio: 1 });
      await page.keyboard.press("Tab");
      await expect(dialog.getByRole("button", { name: "Đóng" })).toBeInViewport({ ratio: 1 });
    }
    await dialog.getByRole("button", { name: "Đóng" }).click();
    await expect(submit).toBeFocused();
  });
}
