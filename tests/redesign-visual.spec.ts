import { expect, test } from '@playwright/test';
import { projects } from '../src/data/projects';

function contrast(foreground: string, background: string) {
  const luminance = (color: string) => {
    const channels = color.match(/[\d.]+/g)!.slice(0, 3).map(Number).map(value => {
      const channel = value / 255;
      return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
    });
    return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
  };
  const values = [luminance(foreground), luminance(background)].sort((a, b) => b - a);
  return (values[0] + 0.05) / (values[1] + 0.05);
}

for (const width of [375, 768, 1440]) {
  for (const colorScheme of ['light', 'dark'] as const) {
    test(`responsive layout ${width}px ${colorScheme}`, async ({ page }, testInfo) => {
      await page.setViewportSize({ width, height: 900 });
      await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
      await page.goto('/');
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      await page.evaluate(() => document.fonts.ready);
      const metrics = await page.evaluate(() => ({
        width: innerWidth,
        contentWidth: document.documentElement.scrollWidth,
        featuredColumns: getComputedStyle(document.querySelector('.featured-grid')!).gridTemplateColumns.split(' ').length,
        shopColumns: getComputedStyle(document.querySelector('.shop-grid')!).gridTemplateColumns.split(' ').length,
        background: getComputedStyle(document.documentElement).backgroundColor,
        primary: getComputedStyle(document.querySelector('h1')!).color,
        muted: getComputedStyle(document.querySelector('.project-meta')!).color,
        heroSize: parseFloat(getComputedStyle(document.querySelector('h1')!).fontSize),
        sectionSize: parseFloat(getComputedStyle(document.querySelector('.section-heading h2')!).fontSize),
        projectSize: parseFloat(getComputedStyle(document.querySelector('.featured-project h3')!).fontSize),
        bodySize: parseFloat(getComputedStyle(document.querySelector('.featured-project > p')!).fontSize),
        minimumTextSize: Math.min(...Array.from(document.querySelectorAll('#root *')).filter(element => element.getClientRects().length && Array.from(element.childNodes).some(node => node.nodeType === Node.TEXT_NODE && node.textContent?.trim())).map(element => parseFloat(getComputedStyle(element).fontSize))),
      }));
      expect(metrics.contentWidth).toBe(metrics.width);
      expect(metrics.featuredColumns).toBe(width < 641 ? 1 : 3);
      expect(metrics.shopColumns).toBe(width < 641 ? 1 : width < 1024 ? 2 : 3);
      expect(metrics.background).toBe(colorScheme === 'dark' ? 'rgb(11, 12, 14)' : 'rgb(247, 247, 242)');
      expect(metrics.heroSize).toBeGreaterThan(metrics.sectionSize);
      expect(metrics.sectionSize).toBeGreaterThan(metrics.projectSize);
      expect(metrics.projectSize).toBeGreaterThan(metrics.bodySize);
      expect(metrics.bodySize).toBeGreaterThanOrEqual(18);
      expect(metrics.minimumTextSize).toBeGreaterThanOrEqual(14);
      const ratios = { primary: contrast(metrics.primary, metrics.background), muted: contrast(metrics.muted, metrics.background) };
      expect(ratios.primary).toBeGreaterThanOrEqual(4.5);
      expect(ratios.muted).toBeGreaterThanOrEqual(4.5);
      await testInfo.attach('typography-audit', { body: JSON.stringify({ ...metrics, contrast: ratios }, null, 2), contentType: 'application/json' });
      const indexRows = await page.locator('.project-list li').evaluateAll(rows => rows.map(row => {
        const title = row.querySelector('.list-project')!.getBoundingClientRect();
        const summaryElement = row.querySelector('.list-summary')!;
        const summary = summaryElement.getBoundingClientRect();
        const link = row.querySelector('a')!.getBoundingClientRect();
        return {
          titleRight: title.right,
          titleBottom: title.bottom,
          summaryLeft: summary.left,
          summaryTop: summary.top,
          summaryBottom: summary.bottom,
          linkBottom: link.bottom,
          clipped: summaryElement.scrollHeight > summaryElement.clientHeight + 1,
        };
      }));
      for (const row of indexRows) {
        expect(row.clipped).toBe(false);
        expect(row.summaryBottom).toBeLessThanOrEqual(row.linkBottom);
        if (width < 641) expect(row.summaryTop).toBeGreaterThanOrEqual(row.titleBottom);
        else expect(row.summaryLeft).toBeGreaterThanOrEqual(row.titleRight);
      }
      const heroCopy = await page.locator('.hero-copy').boundingBox();
      const shelf = await page.getByRole('img', { name: "Three-tier white powder-coated shelves with thin red front edges" }).boundingBox();
      expect(heroCopy).not.toBeNull();
      expect(shelf).not.toBeNull();
      if (width < 641) expect(shelf!.y).toBeGreaterThanOrEqual(heroCopy!.y + heroCopy!.height);
      else expect(shelf!.x).toBeGreaterThanOrEqual(heroCopy!.x + heroCopy!.width);
      const brand = page.getByRole('link', { name: 'Austin Carson home', exact: true });
      await expect.poll(() => brand.locator('img').evaluate(el => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
      const brandSize = await brand.boundingBox();
      expect(brandSize!.width).toBeGreaterThanOrEqual(44);
      expect(brandSize!.height).toBeGreaterThanOrEqual(44);
      for (const image of await page.locator('main img').all()) {
        await image.scrollIntoViewIfNeeded();
        await expect.poll(() => image.evaluate(el => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
      }
      // Review artifacts, not pixel baselines. Old layout baselines remain untouched.
      await page.locator('h1').scrollIntoViewIfNeeded();
      const screenshotPath = testInfo.outputPath(`homepage-${width}-${colorScheme}.png`);
      await page.screenshot({ path: screenshotPath, fullPage: true });
      await testInfo.attach(`homepage-${width}-${colorScheme}`, { path: screenshotPath, contentType: 'image/png' });
      await page.locator('#project-index').evaluate(element => element.scrollIntoView({ block: 'start' }));
      await page.screenshot({ path: testInfo.outputPath(`project-index-${width}-${colorScheme}.png`) });
      for (const route of ['/work?q=SVG+converter', '/work?q=zz-no-project-zz', '/work/promptvault', '/shop/lady-portrait', '/about', '/contact', ...projects.filter(project => project.evidence).map(project => `/work/${project.slug}`)]) {
        await page.goto(route);
        await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
        if (route === '/work/korwin-design-system') {
          if (width === 375) {
            const labelsOverlap = await page.locator('.case-facts dt').evaluateAll(labels => labels.some(label => {
              const range = document.createRange();
              range.selectNodeContents(label);
              return range.getBoundingClientRect().right > label.nextElementSibling!.getBoundingClientRect().left;
            }));
            expect(labelsOverlap).toBe(false);
          }
          for (const image of await page.locator('main img').all()) {
            await expect.poll(() => image.evaluate(el => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
          }
          await page.screenshot({ path: testInfo.outputPath(`case-study-${width}-${colorScheme}.png`), fullPage: true });
          await page.locator('summary').click();
          await expect(page.getByRole('heading', { name: 'Evidence', exact: true })).toBeVisible();
          expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
        }
      }
    });
  }
}
