import { expect, test } from '@playwright/test';

for (const width of [375, 768, 1440]) {
  for (const colorScheme of ['light', 'dark'] as const) {
    test(`responsive layout ${width}px ${colorScheme}`, async ({ page }, testInfo) => {
      await page.setViewportSize({ width, height: 900 });
      await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
      await page.goto('/');
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      const metrics = await page.evaluate(() => ({
        width: innerWidth,
        contentWidth: document.documentElement.scrollWidth,
        featuredColumns: getComputedStyle(document.querySelector('.featured-grid')!).gridTemplateColumns.split(' ').length,
        shopColumns: getComputedStyle(document.querySelector('.shop-grid')!).gridTemplateColumns.split(' ').length,
      }));
      expect(metrics.contentWidth).toBe(metrics.width);
      expect(metrics.featuredColumns).toBe(width < 641 ? 1 : 3);
      expect(metrics.shopColumns).toBe(width < 641 ? 1 : width < 1024 ? 2 : 3);
      for (const image of await page.locator('main img').all()) {
        await image.scrollIntoViewIfNeeded();
        await expect.poll(() => image.evaluate(el => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
      }
      // Review artifacts, not pixel baselines. Old layout baselines remain untouched.
      await page.locator('h1').scrollIntoViewIfNeeded();
      const screenshotPath = testInfo.outputPath(`homepage-${width}-${colorScheme}.png`);
      await page.screenshot({ path: screenshotPath, fullPage: true });
      await testInfo.attach(`homepage-${width}-${colorScheme}`, { path: screenshotPath, contentType: 'image/png' });
      for (const route of ['/work/promptvault', '/shop/lady-portrait', '/contact']) {
        await page.goto(route);
        await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
      }
    });
  }
}
