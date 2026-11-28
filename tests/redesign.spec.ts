import { expect, test } from '@playwright/test';
import { projects } from '../src/data/projects';
import pieces from '../src/redesign/pieces.json' with { type: 'json' };

test('homepage retains every project, all eight pieces, and the approved order', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Austin Carson');
  for (const project of projects) {
    await expect(page.locator(`#work h3 a[href="/work/${project.slug}"], #work .project-list a[href="/work/${project.slug}"]`)).toHaveCount(1);
  }
  await expect(page.locator('.piece-card')).toHaveCount(8);
  expect(await page.locator('main > section').evaluateAll(elements => elements.map(el => el.id))).toEqual(['', 'work', 'shop', 'about', 'contact']);
  expect(await page.locator('link[rel="stylesheet"], style').evaluateAll(elements => elements.map(el => el.getAttribute('href') || el.getAttribute('data-vite-dev-id') || '').join(' '))).not.toContain('globals.css');
  await expect(page.locator('body')).not.toContainText('72%');
});

for (const project of projects) {
  test(`direct project route: ${project.slug}`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(`/work/${project.slug}`);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(project.title);
    await expect(page.getByRole('heading', { name: 'Context', exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Approach', exact: true })).toBeVisible();
    if (project.learned) await expect(page.getByRole('heading', { name: 'Learning', exact: true })).toBeVisible();
    if (project.evidence) {
      await expect(page.getByRole('heading', { name: 'Evidence', exact: true })).toBeVisible();
      await expect(page.getByRole('heading', { name: 'Open Items', exact: true })).toBeVisible();
      await expect(page.getByText('Pending review', { exact: true })).toBeVisible();
      for (const source of project.sources || []) {
        if (source.url) await expect(page.getByRole('link', { name: source.label + ' in a new tab', exact: true })).toHaveAttribute('href', source.url);
      }
    }
    for (const image of await page.locator('main img').all()) {
      await image.scrollIntoViewIfNeeded();
      await expect.poll(() => image.evaluate(el => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    }
    await expect(page.getByRole('link', { name: 'Back to work', exact: true })).toHaveAttribute('href', '/work');
    expect(await page.locator('main').innerText()).not.toMatch(/[\u2013\u2014]/);
    expect(errors).toEqual([]);
  });
}

for (const piece of pieces) {
  test(`direct piece route and inquiry: ${piece.slug}`, async ({ page }) => {
    await page.goto(`/shop/${piece.slug}`);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(piece.name);
    await expect(page.getByRole('link', { name: `Inquire about ${piece.name}`, exact: true })).toHaveAttribute('href', `mailto:austncarsn@gmail.com?subject=${encodeURIComponent(`Inquiry about ${piece.name}`)}`);
    await expect(page.getByText('Studio mockup study.', { exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: /cart|bag|checkout|buy/i })).toHaveCount(0);
    if (piece.image) await expect.poll(() => page.locator('main img').evaluate(el => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    else {
      await expect(page.getByText('Image pending review', { exact: true })).toBeVisible();
      await expect(page.locator('main img')).toHaveCount(0);
    }
  });
}

test('keyboard navigation, route focus, hash links, and theme persistence', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Austin Carson');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Work', exact: true }).click();
  await expect(page).toHaveURL(/\/work$/);
  await expect(page.locator('main')).toBeFocused();
  await page.getByRole('link', { name: 'Austin Carson home', exact: true }).click();
  await page.locator('.home-intro').getByRole('link', { name: 'Explore the work' }).click();
  await expect(page.locator('#work')).toBeFocused();
  await page.getByRole('button', { name: 'Switch to dark theme' }).click();
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.getByRole('button', { name: 'Switch to light theme' })).toBeVisible();
});

test('unknown pages have a useful recovery link', async ({ page }) => {
  for (const route of ['/missing-page', '/work/missing-project', '/shop/missing-piece']) {
    await page.goto(route);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Page not found');
    await expect(page.getByRole('link', { name: 'Return to the portfolio', exact: true })).toHaveAttribute('href', '/');
  }
});

for (const route of ['/history', '/playbook', '/workbench', '/work/signal-arcade?view=archive']) {
  test(`preserved reference route: ${route}`, async ({ page }) => {
    await page.goto(route);
    await expect(page.locator('main.app-shell')).toBeVisible();
    await expect(page.getByRole('link', { name: 'Return to portfolio', exact: true })).toBeVisible();
    await page.getByRole('link', { name: 'Return to portfolio', exact: true }).click();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Austin Carson');
    await expect(page.locator('main.app-shell')).toHaveCount(0);
  });
}
