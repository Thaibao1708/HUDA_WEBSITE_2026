import { expect, test } from "@playwright/test";

test.use({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });

test("mobile feedback preserves readable milestones, home artwork, product order and store filters", async ({
  page,
}) => {
  await page.addInitScript(() =>
    localStorage.setItem("huda-age-gate", JSON.stringify({ expiresAt: Date.now() + 60_000 })),
  );
  await page.goto("/ve-huda/");

  const milestone = page
    .getByRole("article")
    .filter({ has: page.getByRole("heading", { name: "Dấu mốc" }) });
  const lines = await milestone
    .getByText("Carlsberg sở hữu toàn bộ cổ phần.", { exact: false })
    .first()
    .evaluate((row) => {
      const text = document.createTreeWalker(row, NodeFilter.SHOW_TEXT);
      let node: Node | null;
      while ((node = text.nextNode())) {
        if (!node.textContent?.includes("Carlsberg sở hữu")) continue;
        const range = document.createRange();
        range.selectNodeContents(node);
        return Array.from(range.getClientRects(), ({ left }) => left);
      }
      return [];
    });
  expect.soft(lines).toHaveLength(2);
  expect.soft(lines[0]).toBeCloseTo(lines[1]);

  const footer = page.getByRole("contentinfo");
  await expect.soft(footer.getByRole("link", { name: "Về HUDA", exact: true })).toHaveCount(1);
  await expect.soft(footer.getByRole("link", { name: "Đậm tình miền Trung" })).toHaveCount(0);
  await expect.soft(footer).toContainText("Đậm tình miền Trung.");

  await page.goto("/");
  const intro = page.getByRole("region", { name: "Về HUDA" });
  const artwork = intro.getByRole("img");
  await expect(artwork).toHaveCount(2);
  for (const image of await artwork.all()) {
    await image.scrollIntoViewIfNeeded();
    expect.soft((await image.boundingBox())?.width).toBeGreaterThan(140);
    expect
      .soft(await image.evaluate((element) => getComputedStyle(element).clipPath))
      .not.toBe("none");
    expect
      .soft(
        await image.evaluate(
          (element: HTMLImageElement) => element.complete && element.naturalWidth > 0,
        ),
      )
      .toBe(true);
  }

  const products = page.getByRole("region", { name: "Sản phẩm nổi bật" }).getByRole("article");
  await expect(products).toHaveCount(3);
  for (const product of await products.all()) {
    const title = (await product.getByRole("heading").boundingBox())!;
    const specs = (await product.getByText(/vol/).boundingBox())!;
    const image = (await product.getByRole("img").boundingBox())!;
    const copy = (await product
      .locator("p")
      .filter({ visible: true, hasNotText: /vol/ })
      .boundingBox())!;
    const action = (await product.getByRole("link", { name: /Xem chi tiết/ }).boundingBox())!;
    expect.soft(image.height).toBeCloseTo(404);
    expect.soft(title.y + title.height).toBeLessThanOrEqual(specs.y);
    expect.soft(specs.y + specs.height).toBeLessThanOrEqual(image.y);
    expect.soft(image.y + image.height).toBeLessThanOrEqual(copy.y);
    expect.soft(copy.y + copy.height).toBeLessThanOrEqual(action.y);
  }
  expect.soft(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);

  await page.goto("/tim-diem-ban/");
  const heading = page.getByRole("heading", { name: "Tìm điểm bán gần bạn" });
  const filters = page.getByRole("form", { name: "Lọc điểm bán" });
  await expect.soft(heading).toHaveCSS("font-size", "56px");
  await expect.soft(heading).toHaveCSS("font-weight", "400");
  expect.soft((await heading.boundingBox())?.height).toBeLessThan(130);
  const boxes = await Promise.all(
    [
      heading,
      filters.getByRole("combobox", { name: "Chọn tỉnh / thành phố" }),
      filters.getByRole("combobox", { name: "Chọn quận / huyện" }),
      filters.getByRole("button", { name: "Tìm điểm bán" }),
    ].map(async (control) => (await control.boundingBox())!),
  );
  for (let i = 1; i < boxes.length; i++) {
    expect.soft(boxes[i].y - boxes[i - 1].y - boxes[i - 1].height).toBeCloseTo(20);
  }
  await expect(page.getByRole("region", { name: "Danh sách điểm bán" })).toBeVisible();
});
