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
        libraryColumns: getComputedStyle(document.querySelector('.slide-library')!).gridTemplateColumns.split(' ').length,
        galleryWidth: document.querySelector('#accents-gallery')!.clientWidth,
        galleryContentWidth: document.querySelector('#accents-gallery')!.scrollWidth,
        background: getComputedStyle(document.documentElement).backgroundColor,
        primary: getComputedStyle(document.querySelector('h1')!).color,
        muted: getComputedStyle(document.querySelector('.slide-catalog')!).color,
        heroSize: parseFloat(getComputedStyle(document.querySelector('h1')!).fontSize),
        sectionSize: parseFloat(getComputedStyle(document.querySelector('.section-heading h2')!).fontSize),
        projectSize: parseFloat(getComputedStyle(document.querySelector('.slide-title')!).fontSize),
        bodySize: parseFloat(getComputedStyle(document.querySelector('body')!).fontSize),
        minimumTextSize: Math.min(...Array.from(document.querySelectorAll('#root *')).filter(element => element.getClientRects().length && Array.from(element.childNodes).some(node => node.nodeType === Node.TEXT_NODE && node.textContent?.trim())).map(element => parseFloat(getComputedStyle(element).fontSize))),
      }));
      expect(metrics.contentWidth).toBe(metrics.width);
      expect(metrics.libraryColumns).toBe(width < 1024 ? 1 : 6);
      if (width === 1440) {
        const featured = await page.locator('.project-slide[data-featured="true"]').all();
        const bounds = await Promise.all(featured.map(slide => slide.boundingBox()));
        expect(bounds).toHaveLength(3);
        expect(new Set(bounds.map(box => box!.y)).size).toBe(1);
        expect(new Set(bounds.map(box => Math.round(box!.height))).size).toBe(1);
        await expect(page.locator('.project-slide')).toHaveCount(3);
      }
      const gallery = page.locator('#accents-gallery');
      expect(metrics.galleryContentWidth).toBeGreaterThan(metrics.galleryWidth);
      const galleryBounds = (await gallery.boundingBox())!;
      const cards = await gallery.locator('.piece-card').evaluateAll(items => items.map(item => {
        const { x, y, right } = item.getBoundingClientRect();
        return { x, y, right };
      }));
      expect(cards).toHaveLength(8);
      expect(new Set(cards.map(card => Math.round(card.y))).size).toBe(1);
      const rightEdge = galleryBounds.x + galleryBounds.width;
      expect(cards.some(card => card.x < rightEdge - 8 && card.right > rightEdge + 8)).toBe(true);
      expect(metrics.background).toBe(colorScheme === 'dark' ? 'rgb(25, 26, 24)' : 'rgb(246, 248, 245)');
      expect(metrics.heroSize).toBeGreaterThan(metrics.sectionSize);
      expect(metrics.sectionSize).toBeGreaterThan(metrics.projectSize);
      expect(metrics.projectSize).toBeGreaterThan(metrics.bodySize);
      expect(metrics.bodySize).toBeGreaterThanOrEqual(18);
      expect(metrics.minimumTextSize).toBeGreaterThanOrEqual(14);
      const ratios = { primary: contrast(metrics.primary, metrics.background), muted: contrast(metrics.muted, metrics.background) };
      expect(ratios.primary).toBeGreaterThanOrEqual(4.5);
      expect(ratios.muted).toBeGreaterThanOrEqual(4.5);
      await testInfo.attach('typography-audit', { body: JSON.stringify({ ...metrics, contrast: ratios }, null, 2), contentType: 'application/json' });
      for (const trigger of await page.locator('.slide-trigger').all()) {
        const bounds = await trigger.boundingBox();
        expect(bounds!.height).toBeGreaterThanOrEqual(44);
        const clipped = await trigger.locator('.slide-title').evaluate(element => {
          const range = document.createRange();
          range.selectNodeContents(element);
          const text = range.getBoundingClientRect();
          const label = element.closest('.slide-paper')!.getBoundingClientRect();
          return text.left < label.left - 1 || text.right > label.right + 1 || text.top < label.top - 1 || text.bottom > label.bottom + 1;
        });
        expect(clipped).toBe(false);
      }
      const hero = page.locator('.home-intro');
      const identity = (await hero.locator('.hero-identity').boundingBox())!;
      const role = (await hero.locator('.hero-role').boundingBox())!;
      const shelf = (await hero.getByRole('img', { name: /three-tier/i }).boundingBox())!;
      const sprite = (await hero.locator('.gazpacho-sprite').boundingBox())!;
      const workLink = (await hero.getByRole('link', { name: 'Explore the work' }).boundingBox())!;
      expect(Math.abs(sprite.x + sprite.width / 2 - shelf.x - shelf.width / 2)).toBeLessThan(2);
      expect(Math.abs(sprite.y + sprite.height - shelf.y - shelf.height / 2)).toBeLessThan(4);
      expect(workLink.y).toBeGreaterThanOrEqual(shelf.y + shelf.height);
      expect(workLink.height).toBeGreaterThanOrEqual(44);
      expect(role.y).toBeGreaterThanOrEqual(identity.y + identity.height - 1);
      expect(shelf.x).toBeGreaterThanOrEqual(role.x + role.width);
      if (width === 375) expect(shelf.y).toBeGreaterThanOrEqual(identity.y + identity.height);
      expect((await hero.boundingBox())!.height).toBeLessThan(450);
      const menu = page.getByRole('navigation', { name: 'Main navigation' });
      await expect(menu.getByRole('link')).toHaveCount(5);
      const cloud = page.locator('.menu-cloud');
      await expect(cloud).toHaveAttribute('aria-hidden', 'true');
      const cloudFill = await cloud.evaluate(el => getComputedStyle(el).fill);
      const menuInk = await menu.getByRole('link').first().evaluate(el => getComputedStyle(el).color);
      expect(contrast(menuInk, cloudFill)).toBeGreaterThanOrEqual(4.5);
      const contextualMarks = page.locator('.studio-mark');
      await expect(contextualMarks).toHaveCount(5);
      for (const mark of await contextualMarks.all()) {
        const bounds = (await mark.boundingBox())!;
        expect(bounds.x).toBeGreaterThanOrEqual(0);
        expect(bounds.x + bounds.width).toBeLessThanOrEqual(width);
        expect(bounds.height).toBeGreaterThan(20);
      }
      const portrait = page.locator('.about-copy .studio-mark--intaglio');
      expect(contrast(await portrait.evaluate(el => getComputedStyle(el).color), metrics.background)).toBeGreaterThanOrEqual(3);
      const signs = page.locator('.section-heading h2');
      await expect(signs).toHaveCount(5);
      const signColors = await signs.evaluateAll(items => items.map(el => ({
        face: getComputedStyle(el).backgroundColor, ink: getComputedStyle(el).color,
        border: getComputedStyle(el, '::after').borderTopWidth,
      })));
      for (const sign of signColors) {
        expect(sign.face).toBe(colorScheme === 'dark' ? 'rgb(41, 89, 63)' : 'rgb(32, 99, 65)');
        expect(sign.border).toBe('1px');
        expect(contrast(sign.ink, sign.face)).toBeGreaterThanOrEqual(4.5);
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
      await page.locator('#project-index').evaluate(element => element.scrollIntoView({ block: 'start' }));
      await page.screenshot({ path: testInfo.outputPath(`slide-library-${width}-${colorScheme}.png`) });
      await page.getByRole('button', { name: 'VectorStudio', exact: true }).click();
      await expect(page.locator('.slide-preview img')).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
      await page.locator('[data-open="true"]').evaluate(element => element.scrollIntoView({ block: 'start' }));
      await page.screenshot({ path: testInfo.outputPath(`slide-open-${width}-${colorScheme}.png`) });
      await page.getByRole('button', { name: 'Close VectorStudio', exact: true }).click();
      await page.locator('.gazpacho-journey').evaluate(element => element.scrollIntoView({ block: 'center' }));
      await page.screenshot({ path: testInfo.outputPath(`gazpacho-${width}-${colorScheme}.png`) });
      for (const route of ['/work', '/work?category=design-systems', '/work?q=SVG+converter', '/work?q=zz-no-project-zz', '/work/promptvault', '/shop/lady-portrait', '/films', '/about', '/contact', ...projects.filter(project => project.evidence).map(project => `/work/${project.slug}`)]) {
        await page.goto(route);
        await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
        if (route === '/work?category=design-systems') {
          const selectedFilter = page.getByRole('button', { name: 'Design systems', exact: true });
          const colors = await selectedFilter.evaluate(el => ({ text: getComputedStyle(el).color, background: getComputedStyle(el).backgroundColor }));
          expect(contrast(colors.text, colors.background)).toBeGreaterThanOrEqual(4.5);
        }
        if (route === '/work') {
          await expect(page.locator('.project-slide')).toHaveCount(23);
          await expect(page.getByRole('group', { name: 'Filter projects' })).toBeVisible();
          for (const title of await page.locator('.slide-title').all()) {
            expect(await title.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
          }
          if (width === 1440) {
            const featured = (await page.locator('.project-slide[data-featured="true"]').first().boundingBox())!;
            const regular = (await page.locator('.project-slide[data-featured="false"]').first().boundingBox())!;
            expect(regular.y).toBeGreaterThan(featured.y + featured.height);
          }
          await page.screenshot({ path: testInfo.outputPath(`project-index-${width}-${colorScheme}.png`) });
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
