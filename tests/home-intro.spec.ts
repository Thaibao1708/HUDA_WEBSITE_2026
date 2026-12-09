import { expect, test } from "@playwright/test";

test("desktop home introduction follows the Figma headline, artwork and milestone layout", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1920, height: 1080 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.addInitScript(() =>
    localStorage.setItem("huda-age-gate", JSON.stringify({ expiresAt: Date.now() + 60_000 })),
  );
  await page.goto("/");

  const intro = page.getByRole("region", { name: "Về HUDA" });
  const title = intro.getByRole("heading", { name: /Một thương hiệu/ });
  await expect(title).toHaveCSS("color", "rgb(0, 122, 61)");
  await page.evaluate(() => document.fonts.ready);
  expect((await title.boundingBox())?.height).toBeCloseTo(340, 0);
  const copy = (await intro.getByText(/HUDA là thương hiệu bia gắn bó/).boundingBox())!;
  const photos = intro.getByRole("img");
  await expect(photos).toHaveCount(2);
  for (const [index, file] of ["home-sunset.webp", "home-boats.webp"].entries()) {
    const photo = photos.nth(index);
    await photo.scrollIntoViewIfNeeded();
    expect(await photo.evaluate((element: HTMLImageElement) => element.currentSrc)).toContain(file);
    expect((await photo.boundingBox())!.x).toBeLessThan(copy.x);
  }
  const milestones = page.getByRole("region", { name: "Dấu mốc" }).getByRole("article");
  await expect(milestones).toHaveCount(3);
  for (const milestone of await milestones.all()) {
    await expect(milestone).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
    await expect(milestone).toHaveCSS("border-top-color", "rgb(215, 215, 215)");
    await expect(milestone).toHaveCSS("border-top-width", "1px");
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(1920);
});
