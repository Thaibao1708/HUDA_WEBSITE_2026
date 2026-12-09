import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const products = [
  {
    name: "HUDA ORIGINAL",
    slug: "huda-original",
    alcohol: "4,7% vol",
    volume: "330 ml (chai)",
    description: /Bia lager nấu tại Huế/,
  },
  {
    name: "HUDA Gold",
    slug: "huda-gold",
    alcohol: "4,7% vol",
    volume: "330 ml",
    description: /Dòng bia pilsner nấu và đóng chai tại Huế/,
  },
  {
    name: "HUDA Ice Twist",
    slug: "huda-ice-twist",
    alcohol: "4,2% vol",
    volume: "330 ml / 250 ml",
    description: /Mang đến trải nghiệm bia Lager/,
  },
  {
    name: "HUDA Ice Blast",
    slug: "huda-ice-blast",
    alcohol: "4,7% vol",
    volume: "330 ml (lon)",
    description: /−1°C/,
  },
];

test("khách xem danh sách và mở từng chi tiết sản phẩm tĩnh", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const product of products) {
    expect((await page.goto("/san-pham/"))?.status()).toBe(200);
    const dialog = page.getByRole("dialog", { name: /xác nhận độ tuổi/i });
    if (product === products[0]) {
      await expect(dialog).toBeVisible();
      await expect(page.getByRole("heading", { name: "Sản phẩm", exact: true })).toHaveCount(0);
      await dialog.getByRole("button", { name: "Tôi đủ 18 tuổi", exact: true }).click();
      await expect(page.getByRole("heading", { name: "Sản phẩm", exact: true })).toBeFocused();
      expect((await new AxeBuilder({ page }).include("main").analyze()).violations).toEqual([]);
    }
    if (product.slug === "huda-ice-blast")
      await page.getByText("Xem thêm", { exact: true }).click();
    const card = page.getByRole("article", { name: product.name, exact: true });
    await expect(card.getByText(product.description).filter({ visible: true })).toBeVisible();
    const image = card.getByRole("img", { name: `Bao bì ${product.name}` });
    await image.scrollIntoViewIfNeeded();
    await expect
      .poll(() => image.evaluate((element: HTMLImageElement) => element.naturalWidth))
      .toBeGreaterThan(0);
    const link = card.getByRole("link", { name: /Xem chi tiết/ });
    await link.focus();
    await page.keyboard.press("Shift+Tab");
    await page.keyboard.press("Tab");
    await expect(link).toBeFocused();
    await expect(link).toHaveCSS("outline-style", "solid");
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(`/san-pham/${product.slug}/`);
    const heading = page.getByRole("heading", { level: 1, name: product.name });
    await expect(heading).toBeVisible();
    expect((await page.reload())?.status()).toBe(200);
    await expect(heading).toBeVisible();
    const detail = page.getByRole("main");
    await expect(detail.getByRole("heading", { name: "Mô tả" })).toBeVisible();
    const store = detail.getByRole("link", { name: "Tìm điểm bán" });
    await expect(store).toHaveAttribute("href", /\/tim-diem-ban\/?$/);
    await expect(store).toHaveCSS("background-color", "rgb(0, 122, 61)");
    await expect(store.locator(".huda-arrow")).toHaveCSS("background-color", "rgb(255, 255, 255)");
    await expect(store.locator(".huda-arrow")).toHaveCSS("color", "rgb(0, 122, 61)");
    const specs = detail.locator("summary").filter({ hasText: "Thông số" });
    const chevron = specs.locator("svg");
    await expect(chevron).toBeVisible();
    await expect(chevron).toHaveCSS("rotate", "none");
    await specs.focus();
    await page.keyboard.press("Space");
    await expect(detail.locator("dd").getByText(product.alcohol, { exact: true })).toBeHidden();
    await expect(chevron).toHaveCSS("rotate", "-90deg");
    await page.keyboard.press("Enter");
    await expect(detail.locator("dd").getByText(product.alcohol, { exact: true })).toBeVisible();
    await expect(detail.locator("dd").getByText(product.volume, { exact: true })).toBeVisible();

    const related = detail.getByRole("region", { name: /Sản phẩm khác|Khám phá thêm/ });
    const relatedSlugs = {
      "huda-original": ["huda-gold", "huda-ice-twist"],
      "huda-gold": ["huda-original", "huda-ice-blast"],
      "huda-ice-twist": ["huda-original", "huda-ice-blast"],
      "huda-ice-blast": ["huda-original", "huda-gold"],
    }[product.slug]!;
    await expect(related.getByRole("link", { name: /Xem chi tiết/ })).toHaveCount(2);
    for (const other of products.filter((item) => relatedSlugs.includes(item.slug))) {
      await expect(
        related.getByRole("link", { name: new RegExp(other.name, "i") }),
      ).toHaveAttribute("href", new RegExp(`/san-pham/${other.slug}/?$`));
    }
  }
});

test("Xem thêm mở hai phiên bản lon và Ice Blast bằng bàn phím", async ({ page }) => {
  await page.goto("/san-pham/");
  await page.getByRole("button", { name: "Tôi đủ 18 tuổi" }).click();
  const cards = page.getByRole("main").getByRole("article");
  await expect(cards).toHaveCount(3);
  const more = page.getByRole("button", { name: "Xem thêm", exact: true });
  await cards.last().getByRole("link").focus();
  await page.keyboard.press("Tab");
  await expect(more).toBeFocused();
  await expect(more).toHaveCSS("outline-style", "solid");
  await page.keyboard.press("Enter");
  await expect(cards.getByRole("heading")).toHaveText([
    "HUDA ORIGINAL",
    "HUDA Gold",
    "HUDA Ice Twist",
    "HUDA Gold (lon)",
    "HUDA Ice Twist (lon)",
    "HUDA Ice Blast",
  ]);
  await page.keyboard.press("Tab");
  await expect(cards.nth(3).getByRole("link")).toBeFocused();
  for (const [name, slug] of [
    ["Gold", "gold"],
    ["Ice Twist", "ice-twist"],
  ]) {
    const card = cards.filter({
      has: page.getByRole("heading", { name: `HUDA ${name} (lon)`, exact: true }),
    });
    await expect(card.getByRole("link")).toHaveAttribute("href", `/san-pham/huda-${slug}/`);
    const image = card.getByRole("img");
    await image.scrollIntoViewIfNeeded();
    await expect
      .poll(() => image.evaluate((element: HTMLImageElement) => element.naturalWidth))
      .toBeGreaterThan(0);
  }
  const collapse = page.getByRole("button", { name: "Thu gọn", exact: true });
  await expect(collapse).toBeVisible();
  const lastCard = (await cards.last().boundingBox())!;
  expect((await collapse.boundingBox())!.y).toBeGreaterThan(lastCard.y + lastCard.height);
  await cards.last().getByRole("link").focus();
  await page.keyboard.press("Tab");
  await expect(collapse).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(cards).toHaveCount(3);
  await expect(more).toBeFocused();
});

test("slug không tồn tại trả về trang 404 tĩnh", async ({ page }) => {
  expect((await page.goto("/san-pham/khong-ton-tai/"))?.status()).toBe(404);
  await page.getByRole("button", { name: "Tôi đủ 18 tuổi", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Không tìm thấy trang" })).toBeVisible();
  await page.getByRole("link", { name: "Xem danh sách sản phẩm" }).click();
  await expect(page).toHaveURL("/san-pham/");
});

for (const width of [1920, 768, 390]) {
  test(`danh mục và chi tiết không tràn ngang ở ${width}px`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/san-pham/");
    await page.getByRole("button", { name: "Tôi đủ 18 tuổi", exact: true }).click();

    await page.getByText("Xem thêm", { exact: true }).click();
    for (const slug of ["", ...products.map((product) => product.slug)]) {
      if (slug) expect((await page.goto(`/san-pham/${slug}/`))?.status()).toBe(200);
      const main = page.getByRole("main");
      await expect(main.getByRole("heading", { level: 1 })).toBeVisible();
      for (const image of await main.getByRole("img", { name: /^(Bao bì|Lon bia)/ }).all()) {
        await image.scrollIntoViewIfNeeded();
        await expect
          .poll(() => image.evaluate((element: HTMLImageElement) => element.naturalWidth))
          .toBeGreaterThan(0);
      }
      if (slug) {
        const related = main.getByRole("region", { name: /Sản phẩm khác|Khám phá thêm/ });
        for (const image of await related.getByRole("img").all()) {
          expect(
            await image.evaluate((element) => {
              const image = element.getBoundingClientRect();
              const panel = element.parentElement!.getBoundingClientRect();
              return Math.max(
                panel.top - image.top,
                panel.left - image.left,
                image.bottom - panel.bottom,
                image.right - panel.right,
              );
            }),
            `${slug}: ${await image.getAttribute("alt")}`,
          ).toBeLessThanOrEqual(0);
        }
      }
      if (!slug && width < 1024) {
        for (const card of await main.getByRole("article").all()) {
          const image = await card.getByRole("img").boundingBox();
          const copy = await card.locator("p").boundingBox();
          expect(image!.y + image!.height).toBeLessThanOrEqual(copy!.y);
        }
      }
      const overflow = await page.evaluate(() => {
        const { clientWidth, scrollWidth } = document.documentElement;
        return {
          excess: scrollWidth - clientWidth,
          elements: [...document.querySelectorAll("main, main *, footer, footer *")]
            .filter((element) => {
              const rect = element.getBoundingClientRect();
              return rect.width && (rect.left < -1 || rect.right > clientWidth + 1);
            })
            .map((element) => element.className)
            .slice(0, 10),
        };
      });
      expect(overflow.excess, JSON.stringify(overflow.elements)).toBe(0);
      if (process.env.CATALOG_SCREENSHOTS) {
        await main.getByRole("heading", { level: 1 }).blur();
        await page.screenshot({
          fullPage: true,
          path: testInfo.outputPath(`${slug || "san-pham"}-${width}.png`),
        });
      }
    }
  });
}
