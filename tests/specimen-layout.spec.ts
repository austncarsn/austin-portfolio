import { expect, test } from '@playwright/test';

function contrast(foreground: string, background: string): number {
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

// design.md v1.1: no horizontal overflow, nothing under 13px, the real fonts load.
for (const width of [390, 768, 1440]) {
  for (const route of ['/', '/work', '/type', '/contact']) {
    test(`layout ${route} at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(route);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      await page.evaluate(() => document.fonts.ready);
      const metrics = await page.evaluate(() => {
        const texts = Array.from(document.querySelectorAll('#root *')).filter(element =>
          element.getClientRects().length
          && !element.closest('[aria-hidden="true"]')
          && Array.from(element.childNodes).some(node => node.nodeType === Node.TEXT_NODE && node.textContent?.trim()));
        return {
          width: innerWidth,
          contentWidth: document.documentElement.scrollWidth,
          minimumText: Math.min(...texts.map(element => parseFloat(getComputedStyle(element).fontSize))),
          fonts: Array.from(document.fonts).filter(font => font.status === 'loaded').map(font => font.family.replace(/"/g, '')),
          body: getComputedStyle(document.body).color,
          muted: getComputedStyle(document.querySelector('.label, .note, .muted') || document.body).color,
          background: getComputedStyle(document.body).backgroundColor,
        };
      });
      expect(metrics.contentWidth).toBe(metrics.width);
      expect(metrics.minimumText).toBeGreaterThanOrEqual(13);
      expect(metrics.fonts).toContain('Eosin Display');
      expect(metrics.fonts).toContain('Hematoxylin Mono');
      expect(contrast(metrics.body, metrics.background)).toBeGreaterThanOrEqual(7);
      expect(contrast(metrics.muted, metrics.background)).toBeGreaterThanOrEqual(4.5);
    });
  }
}
