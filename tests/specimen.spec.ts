import { expect, test } from '@playwright/test';
import { projects } from '../src/data/projects';
import pieces from '../src/redesign/pieces.json' with { type: 'json' };

const ROUTES = ['/', '/work', '/type', '/shrimps', '/films', '/shop', '/contact', `/work/${projects[0].slug}`, `/shop/${pieces[0].slug}`];

test('every route renders one h1 with the site header', async ({ page }) => {
  for (const route of ROUTES) {
    await page.goto(route);
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
    await expect(page.getByRole('navigation', { name: 'Main' })).toBeVisible();
  }
});

test('main navigation reaches each part and marks the current page', async ({ page }) => {
  await page.goto('/');
  const nav = page.getByRole('navigation', { name: 'Main' });
  for (const [name, path] of [['Work', '/work'], ['Type', '/type'], ['Shrimps', '/shrimps'], ['Films', '/films'], ['Contact', '/contact']]) {
    await nav.getByRole('link', { name, exact: true }).click();
    await expect(page).toHaveURL(path);
    await expect(nav.getByRole('link', { name, exact: true })).toHaveAttribute('aria-current', 'page');
  }
});

test('work index filters and opens a project report', async ({ page }) => {
  await page.goto('/work');
  const all = page.locator('.cassettes > li');
  await expect(all.first()).toBeVisible();
  const total = await all.count();
  expect(total).toBe(projects.length + 2);
  await page.getByRole('button', { name: 'Tools' }).click();
  await expect(page).toHaveURL(/filter=tools/);
  expect(await all.count()).toBeLessThan(total);
  await page.getByRole('button', { name: 'All projects' }).click();
  await page.getByRole('link', { name: projects[0].title, exact: true }).first().click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(projects[0].title);
});

test('films and The Accents keep their addresses', async ({ page }) => {
  await page.goto('/films');
  await expect(page.locator('video').first()).toHaveAttribute('preload', 'none');
  await page.goto('/shop');
  await page.getByRole('link', { name: pieces[0].name, exact: true }).click();
  await expect(page).toHaveURL(`/shop/${pieces[0].slug}`);
  await expect(page.getByRole('link', { name: 'Inquire about this piece' })).toHaveAttribute('href', /^mailto:/);
});

test('old about address redirects and unknown addresses show the 404 page', async ({ page }) => {
  await page.goto('/about');
  await expect(page).toHaveURL('/contact');
  await page.goto('/no-such-page');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Nothing');
});

test('contact form composes an email instead of posting anywhere', async ({ page }) => {
  await page.goto('/contact');
  await expect(page.locator('form')).not.toHaveAttribute('action', /.+/);
  await page.getByLabel('Name').fill('Test Lab');
  await page.getByLabel('Details').fill('A slide label that will not scan.');
  await page.getByRole('button', { name: 'Send' }).click();
  await expect(page.getByRole('status')).toContainText('If no email app opened');
});

test('the type tester changes every cut sample', async ({ page }) => {
  await page.goto('/type');
  await page.getByLabel('Sample text').fill('Hamburgefonstiv');
  await expect(page.locator('.cut-sample').first()).toHaveText('Hamburgefonstiv');
  await expect(page.locator('.cut-sample')).toHaveCount(8);
});

test('home page links to every page in the index', async ({ page }) => {
  await page.goto('/');
  const index = page.getByRole('navigation', { name: 'Pages' });
  for (const path of ['/work', '/type', '/shrimps', '/films', '/shop', '/contact']) {
    await expect(index.locator(`a[href="${path}"]`)).toHaveCount(1);
  }
});
