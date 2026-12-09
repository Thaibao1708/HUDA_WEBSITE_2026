import { expect, test } from "@playwright/test";

test("desktop featured products follow the Figma alternating layout", async ({ page }) => {
  await page.setViewportSize({ width: 1920, height: 1080 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.addInitScript(() =>
    localStorage.setItem("huda-age-gate", JSON.stringify({ expiresAt: Date.now() + 60_000 })),
  );
  await page.goto("/");
  const section = page.getByRole("region", { name: "Sản phẩm nổi bật" });
  await expect(section.getByText("KHÁM PHÁ", { exact: true })).toBeHidden();
  const products = section.getByRole("article");
  await expect(products).toHaveCount(3);
  for (const [index, product] of (await products.all()).entries()) {
    const image = product.getByRole("img");
    await image.scrollIntoViewIfNeeded();
    const art = (await image.boundingBox())!;
    const heading = product.getByRole("heading");
    const title = (await heading.boundingBox())!;
    expect(index === 1 ? title.x < art.x : art.x + art.width < title.x).toBe(true);
    await expect(heading).toHaveCSS("font-size", "48px");
    await expect(product).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
    await expect(product.getByText(/vol/)).toHaveCSS("border-top-width", "1px");
    const details = product.getByRole("link", { name: "Xem chi tiết" });
    await expect(details).toHaveCSS("background-color", "rgb(0, 122, 61)");
    await expect(details).toHaveAttribute(
      "href",
      `/san-pham/${["huda-original", "huda-gold", "huda-ice-twist"][index]}/`,
    );
    await expect
      .poll(() => image.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0))
      .toBe(true);
  }
  const allProducts = section.getByRole("link", { name: "Xem tất cả sản phẩm" });
  const box = (await allProducts.boundingBox())!;
  expect(box.x + box.width / 2).toBeCloseTo(960, 0);
  await expect(allProducts).toHaveCSS("border-top-width", "1px");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(1920);
});
