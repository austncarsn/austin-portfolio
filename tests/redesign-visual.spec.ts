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

test('filtered projects fit a narrow phone at default and enlarged text sizes', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 844 });
  await page.goto('/work?q=a');
  await expect(page.locator('#project-results')).toContainText('found');
  await page.evaluate(() => document.fonts.ready);
  for (const size of ['100%', '125%', '200%']) {
    await page.evaluate(value => { document.documentElement.style.fontSize = value; }, size);
    const masthead = page.locator('.work-masthead');
    expect(await masthead.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  }
});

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
        background: getComputedStyle(document.documentElement).backgroundColor,
        primary: getComputedStyle(document.querySelector('h1')!).color,
        muted: getComputedStyle(document.querySelector('.hero-role')!).color,
        heroSize: parseFloat(getComputedStyle(document.querySelector('h1')!).fontSize),
        bodySize: parseFloat(getComputedStyle(document.querySelector('body')!).fontSize),
        minimumTextSize: Math.min(...Array.from(document.querySelectorAll('#root *')).filter(element => element.getClientRects().length && Array.from(element.childNodes).some(node => node.nodeType === Node.TEXT_NODE && node.textContent?.trim())).map(element => parseFloat(getComputedStyle(element).fontSize))),
      }));
      expect(metrics.contentWidth).toBe(metrics.width);
      expect(metrics.background).toBe(colorScheme === 'dark' ? 'rgb(22, 21, 23)' : 'rgb(248, 247, 244)');
      expect(metrics.heroSize).toBeGreaterThan(metrics.bodySize);
      expect(metrics.bodySize).toBeGreaterThanOrEqual(18);
      expect(metrics.minimumTextSize).toBeGreaterThanOrEqual(14);
      const ratios = { primary: contrast(metrics.primary, metrics.background), muted: contrast(metrics.muted, metrics.background) };
      expect(ratios.primary).toBeGreaterThanOrEqual(4.5);
      expect(ratios.muted).toBeGreaterThanOrEqual(4.5);
      await testInfo.attach('typography-audit', { body: JSON.stringify({ ...metrics, contrast: ratios }, null, 2), contentType: 'application/json' });
      const hero = page.locator('.home-intro');
      const identity = (await hero.locator('.hero-identity').boundingBox())!;
      const shelf = (await hero.locator('.hero-shelves').boundingBox())!;
      const workLink = (await hero.getByRole('link', { name: 'View projects' }).boundingBox())!;
      expect(workLink.y).toBeGreaterThan(identity.y);
      expect(workLink.y + workLink.height).toBeLessThanOrEqual(identity.y + identity.height + 1);
      expect(workLink.y + workLink.height).toBeLessThan(900);
      expect(workLink.height).toBeGreaterThanOrEqual(44);
      if (width === 375) {
        expect(shelf.y).toBeGreaterThanOrEqual(identity.y + identity.height - 1);
      } else if (width === 1440) {
        expect(shelf.x).toBeGreaterThanOrEqual(identity.x + identity.width - 1);
      }
      const objects = hero.locator('.shelf-object, .gazpacho-journey');
      await expect(objects).toHaveCount(4);
      for (const object of await objects.all()) {
        const bounds = (await object.boundingBox())!;
        expect(bounds.width).toBeGreaterThan(10);
        expect(bounds.height).toBeGreaterThan(10);
        expect(bounds.x).toBeGreaterThanOrEqual(shelf.x - 1);
        expect(bounds.y).toBeGreaterThanOrEqual(shelf.y - 1);
        expect(bounds.x + bounds.width).toBeLessThanOrEqual(shelf.x + shelf.width + 1);
        expect(bounds.y + bounds.height).toBeLessThanOrEqual(shelf.y + shelf.height + 1);
      }
      const menu = page.getByRole('navigation', { name: 'Main navigation' });
      await expect(menu.getByRole('link')).toHaveCount(5);
      for (const link of await menu.getByRole('link').all()) {
        await expect(link).toBeInViewport({ ratio: 1 });
        const { color, width, height } = await link.evaluate(el => ({
          color: getComputedStyle(el).color, width: el.clientWidth, height: el.clientHeight,
        }));
        expect(contrast(color, metrics.background)).toBeGreaterThanOrEqual(4.5);
        expect(Math.min(width, height)).toBeGreaterThanOrEqual(44);
      }
      const brand = page.getByRole('link', { name: 'austin carson home', exact: true });
      await expect(brand.locator('.studio-mark--counterform')).toBeVisible();
      await expect(page.locator('link[rel="icon"]')).toHaveAttribute('href', '/assets/studio-marks/counterform.svg');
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
      for (const route of ['/work', '/work?category=design-systems', '/work?q=SVG+converter', '/work?q=zz-no-project-zz', '/work/promptvault', '/shop', '/shop/lady-portrait', '/films', '/about', '/contact', ...projects.filter(project => project.evidence).map(project => `/work/${project.slug}`)]) {
        await page.goto(route);
        await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
        if (route === '/work?category=design-systems') {
          const selectedFilter = page.getByRole('button', { name: 'Design systems', exact: true });
          const colors = await selectedFilter.evaluate(el => {
            let surface: Element = el;
            while (surface.parentElement && getComputedStyle(surface).backgroundColor === 'rgba(0, 0, 0, 0)') surface = surface.parentElement;
            return { text: getComputedStyle(el).color, background: getComputedStyle(surface).backgroundColor };
          });
          expect(contrast(colors.text, colors.background)).toBeGreaterThanOrEqual(4.5);
        }
        if (route === '/work') {
          await expect(page.locator('.project-slide')).toHaveCount(projects.length);
          await expect(page.getByRole('group', { name: 'Filter projects' })).toBeVisible();
          const border = await page.getByRole('search').evaluate(el => getComputedStyle(el).borderColor);
          expect(contrast(border, metrics.background)).toBeGreaterThanOrEqual(3);
          const rows = page.locator('.slide-row');
          const rowBounds = await rows.evaluateAll(elements => elements.map(el => {
            const { y, height, x, width } = el.getBoundingClientRect();
            const title = el.querySelector('.slide-trigger')!;
            const range = document.createRange();
            range.selectNodeContents(title);
            const text = range.getBoundingClientRect();
            return { y, height, x, width, clipped: text.left < x - 1 || text.right > x + width + 1 };
          }));
          expect(rowBounds.every(row => row.height >= 44 && !row.clipped)).toBe(true);
          expect(new Set(rowBounds.map(row => Math.round(row.x))).size).toBe(1);
          expect(rowBounds.every((row, i) => !i || row.y >= rowBounds[i - 1].y + rowBounds[i - 1].height - 1)).toBe(true);
          await page.screenshot({ path: testInfo.outputPath(`project-index-${width}-${colorScheme}.png`) });
          await page.getByRole('button', { name: 'VectorStudio', exact: true }).click();
          await expect(page.locator('.slide-preview img')).toBeVisible();
          expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
          await page.screenshot({ path: testInfo.outputPath(`project-open-${width}-${colorScheme}.png`) });
        }
        if (route === '/shop') {
          const gallery = page.getByRole('region', { name: 'Browse the studio pieces' });
          const dimensions = await gallery.evaluate(el => ({ width: el.clientWidth, scrollWidth: el.scrollWidth }));
          expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.width);
          const cards = await gallery.locator('.piece-card').evaluateAll(items => items.map(item => item.getBoundingClientRect().y));
          expect(cards).toHaveLength(8);
          expect(new Set(cards.map(Math.round)).size).toBe(1);
        }
        if (route === '/about') {
          const portrait = page.locator('.about-copy .studio-mark--intaglio');
          expect(contrast(await portrait.evaluate(el => getComputedStyle(el).color), metrics.background)).toBeGreaterThanOrEqual(3);
        }
        if (route === '/films') {
          await page.evaluate(() => document.fonts.ready);
          await expect(page.locator('.film-card')).toHaveCount(6);
          expect(await page.evaluate(() => getComputedStyle(document.documentElement).backgroundColor)).toBe('rgb(0, 0, 0)');
          const colors = await page.locator('.film-intro-copy').evaluate(el => ({ text: getComputedStyle(el).color, background: getComputedStyle(document.documentElement).backgroundColor }));
          expect(contrast(colors.text, colors.background)).toBeGreaterThanOrEqual(4.5);
          await page.screenshot({ path: testInfo.outputPath(`films-${width}-${colorScheme}.png`), fullPage: true });
          for (const film of ['Amethyst orbit', 'Ethereal flames', 'Retro racing thrills', 'Peaceful panda moments']) {
            await page.getByRole('button', { name: `Select ${film}`, exact: true }).click();
            const screen = await page.locator('.film-screen').boundingBox();
            const player = await page.locator('video').boundingBox();
            expect(screen!.width).toBeLessThanOrEqual(width);
            expect(screen!.height).toBeLessThanOrEqual(900 * .76 + 1);
            expect(Math.abs(player!.width - screen!.width)).toBeLessThanOrEqual(1);
            expect(Math.abs(player!.height - screen!.height)).toBeLessThanOrEqual(1);
            const nativeRatio = await page.locator('video').evaluate(el => el.width / el.height);
            expect(Math.abs(screen!.width - screen!.height * nativeRatio)).toBeLessThanOrEqual(2);
            const device = (await page.locator('.film-device').boundingBox())!;
            expect(device.width - screen!.width).toBeLessThanOrEqual(16);
            expect(device.height - screen!.height).toBeLessThanOrEqual(16);
            expect(await page.locator('video').evaluate(el => getComputedStyle(el).objectFit)).toBe('contain');
            expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
          }
          await page.screenshot({ path: testInfo.outputPath(`films-portrait-${width}-${colorScheme}.png`) });

        }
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
