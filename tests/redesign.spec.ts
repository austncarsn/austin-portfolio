import { expect, test } from '@playwright/test';
import { projects } from '../src/data/projects';
import pieces from '../src/redesign/pieces.json' with { type: 'json' };

test('portfolio and reference pages render lowercase while preserving source labels', async ({ page }) => {
  for (const path of ['/', '/work', '/work/svg-converter', '/shop/lady-portrait', '/films', '/about', '/contact', '/history', '/playbook', '/workbench']) {
    await page.goto(path);
    await expect(page.locator('#root')).not.toBeEmpty();
    const rendered = await page.locator('#root').innerText();
    expect(rendered).toBe(rendered.toLowerCase());
  }
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  const fonts = await page.evaluate(() => performance.getEntriesByType('resource').map(entry => entry.name).filter(name => name.endsWith('.woff2')));
  expect(fonts.length).toBeGreaterThanOrEqual(2);
  expect(fonts.every(name => name.includes('/talivo-0.10.3/'))).toBe(true);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Austin Carson');
});

test('homepage retains every project, all eight pieces, and the approved order', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Austin Carson');
  for (const project of projects) {
    await expect(page.getByRole('button', { name: project.title, exact: true })).toHaveCount(1);
  }
  await expect(page.locator('.piece-card')).toHaveCount(8);
  expect(await page.locator('main > section').evaluateAll(elements => elements.map(el => el.id))).toEqual(['', 'work', 'films', 'shop', 'about', 'contact']);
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
      await expect(page.getByRole('heading', { name: 'Evidence', exact: true })).not.toBeVisible();
      expect(await page.locator('main').innerText()).not.toContain('[unknown]');
      await page.locator('summary').filter({ hasText: 'Sources and project notes' }).click();
      await expect(page.getByRole('heading', { name: 'Evidence', exact: true })).toBeVisible();
      await expect(page.getByRole('heading', { name: 'Open Items', exact: true })).toBeVisible();
      await expect(page.getByText('Documentation under review. Unresolved details remain marked [unknown].', { exact: true })).toBeVisible();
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

test('keyboard navigation, route focus, hash links, and theme persistence', async ({ page, browserName }) => {
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Austin Carson');
  // macOS WebKit uses Option+Tab for links when full keyboard access is off.
  // https://github.com/microsoft/playwright/issues/5609
  await page.keyboard.press(browserName === 'webkit' && process.platform === 'darwin' ? 'Alt+Tab' : 'Tab');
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

test('project search supports shared URLs, multiple words, empty results, and keyboard reset', async ({ page }) => {
  await page.goto('/work?q=SVG+converter');
  const query = page.getByRole('searchbox', { name: 'Find a project' });
  await expect(query).toHaveValue('SVG converter');
  await expect(page.locator('.project-slide')).toHaveCount(1);
  await expect(page.locator('.slide-library')).toContainText('VectorStudio');
  await expect(page.locator('.slide-library .slide-number')).toHaveText('01');
  const converter = page.getByRole('button', { name: 'VectorStudio', exact: true });
  await converter.click();
  await expect(converter).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('.slide-summary')).toContainText('A browser tool for converting images into SVGs');
  await expect(page.locator('iframe')).toHaveCount(0);
  await expect(page.getByRole('status')).toHaveText('1 project found');
  await expect(page.locator('.featured-grid')).toHaveCount(0);
  await query.fill('  swiftUI  ');
  await expect(page.locator('.slide-library')).toContainText('Accession Trainer');
  await expect(page.locator('.slide-library')).toContainText('English Grammar');
  await expect(page.locator('.project-slide')).toHaveCount(2);
  await query.fill('zz-no-project-zz');
  await expect(page.getByRole('status')).toHaveText('0 projects found');
  await expect(page.getByText(/No projects match this search/)).toBeVisible();
  await page.getByRole('button', { name: 'Clear search', exact: true }).focus();
  await page.keyboard.press('Enter');
  await expect(query).toBeFocused();
  await expect(query).toHaveValue('');
  await expect(page).toHaveURL(/\/work$/);
  await expect(page.locator('.project-slide')).toHaveCount(projects.length);
  await expect(page.locator('.slide-number').first()).toHaveText('01');
  await query.fill('Chronoflora Studio');
  await expect(page.locator('.project-slide')).toHaveCount(1);
  await expect(page.locator('.slide-number')).toHaveText('04');
  await page.getByRole('button', { name: 'Chronoflora Studio', exact: true }).focus();
  await page.keyboard.press('Enter');
  await page.getByRole('link', { name: 'Project notes', exact: true }).click();
  await expect(page).toHaveURL(/\/work\/chronoflora-studio$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Chronoflora Studio');
});

test('project notes are keyboard accessible and reset between project routes', async ({ page }) => {
  await page.goto('/work/korwin-design-system');
  const summary = page.locator('summary');
  await summary.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('.project-notes')).toHaveAttribute('open', '');
  await expect(page.getByRole('heading', { name: 'Evidence', exact: true })).toBeVisible();
  await page.getByRole('navigation', { name: 'Next project' }).getByRole('link').click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Color Rodeo');
  await expect(page.locator('.project-notes')).not.toHaveAttribute('open', '');
});

test('slides load one app on demand, offer a preview, and restore keyboard focus', async ({ page }) => {
  const requests: string[] = [];
  await page.route('https://figma-prompt-generator.vercel.app/**', route => {
    requests.push(route.request().url());
    return route.fulfill({ contentType: 'text/html', body: '<html><body><button onclick="this.textContent=\'App interacted\'">Try app</button></body></html>' });
  });
  await page.goto('/work');
  await expect(page.locator('iframe')).toHaveCount(0);
  expect(requests).toEqual([]);
  const prompt = page.getByRole('button', { name: 'PromptVault', exact: true });
  await prompt.click();
  await expect(page.locator('iframe')).toHaveCount(1);
  await page.frameLocator('iframe').getByRole('button', { name: 'Try app' }).click();
  await expect(page.frameLocator('iframe').getByRole('button')).toHaveText('App interacted');
  await page.getByRole('button', { name: 'View preview', exact: true }).click();
  await expect(page.locator('iframe')).toHaveCount(0);
  await expect(page.locator('.slide-preview img')).toBeVisible();
  await page.getByRole('button', { name: 'Show live app', exact: true }).click();
  await expect(page.locator('iframe')).toHaveCount(1);
  const vector = page.getByRole('button', { name: 'VectorStudio', exact: true });
  await vector.click();
  await expect(prompt).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('iframe')).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'Open app in a new tab' })).toHaveAttribute('href', 'https://image-svg-converter-phi.vercel.app/');
  await page.getByRole('button', { name: 'Close VectorStudio', exact: true }).click();
  await expect(vector).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(prompt).toBeFocused();
  await page.keyboard.press('Enter');
  await page.keyboard.press('Escape');
  await expect(prompt).toHaveAttribute('aria-expanded', 'false');
  await expect(prompt).toBeFocused();
});

test('Gazpacho can pause, arrive, replay, and respect reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  const scene = page.locator('.gazpacho-journey');
  await scene.scrollIntoViewIfNeeded();
  await expect(scene).toHaveAttribute('data-running', 'true');
  await page.getByRole('button', { name: 'Pause Gazpacho', exact: true }).click();
  await expect(scene).toHaveAttribute('data-running', 'false');
  expect(await page.locator('.gazpacho-sprite').evaluate(el => getComputedStyle(el).animationPlayState)).toBe('paused');
  await page.getByRole('button', { name: 'Resume Gazpacho', exact: true }).click();
  await page.locator('.gazpacho-traveler').evaluate(el => el.getAnimations().forEach(animation => animation.finish()));
  await expect(page.getByRole('button', { name: 'Walk again', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Walk again', exact: true }).click();
  await expect(scene).toHaveAttribute('data-arrived', 'false');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(scene).toHaveAttribute('data-reduced', 'true');
  await expect(page.getByRole('button', { name: 'Pause Gazpacho', exact: true })).toHaveCount(0);
  expect(await page.locator('.gazpacho-sprite').evaluate(el => getComputedStyle(el).animationName)).toBe('none');
});

test('About contains two supported paragraphs and the intended font loads locally', async ({ page }) => {
  await page.goto('/about');
  await expect(page.locator('.about-biography > p')).toHaveCount(2);
  await expect(page.locator('.about-biography')).toContainText('pathology accessioning clerk');
  await page.evaluate(() => document.fonts.ready);
  for (const family of ['Talivo Display', 'Talivo Text']) {
    expect(await page.evaluate(name => Array.from(document.fonts).some(font => font.family.replace(/["']/g, '') === name && font.status === 'loaded'), family)).toBe(true);
  }
  expect(await page.locator('h1').evaluate(el => getComputedStyle(el).fontFamily)).toContain('Talivo Display');
  expect(await page.locator('.about-biography').evaluate(el => getComputedStyle(el).fontFamily)).toContain('Talivo Text');
});

test('film library supports entry, filters, selection links, and theme restoration', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  await page.getByRole('link', { name: 'Enter the screening room', exact: true }).click();
  await expect(page).toHaveURL(/\/films$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Moving images.');
  await expect(page.locator('html')).toHaveAttribute('data-exhibit', 'films');
  await expect(page.locator('.film-card')).toHaveCount(6);
  await page.getByRole('group', { name: 'Filter films' }).getByRole('button', { name: 'Motion', exact: true }).click();
  await expect(page.locator('.film-card')).toHaveCount(2);
  await page.getByRole('button', { name: 'Select Ethereal flames', exact: true }).click();
  await expect(page).toHaveURL(/film=ethereal-flames/);
  await expect(page.locator('#film-title')).toHaveText('Ethereal flames');
  await expect(page.locator('#film-title')).toBeFocused();
  await expect(page.locator('video')).toHaveCount(1);
  await expect(page.locator('video')).toHaveAttribute('src', '/assets/films/ethereal-flames.mp4');
  await page.reload();
  await expect(page.locator('#film-title')).toHaveText('Ethereal flames');
  await page.getByRole('link', { name: 'Return to the portfolio', exact: true }).click();
  await expect(page.locator('html')).not.toHaveAttribute('data-exhibit', 'films');
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).backgroundColor)).toBe('rgb(247, 247, 242)');
});

test('film playback starts only on request and can pause', async ({ page }) => {
  await page.goto('/films?film=cosmic-stardust');
  const video = page.locator('video');
  await expect.poll(() => video.evaluate(el => (el as HTMLVideoElement).readyState)).toBeGreaterThanOrEqual(1);
  expect(await video.evaluate(el => (el as HTMLVideoElement).paused)).toBe(true);
  await page.getByRole('button', { name: 'Play film', exact: true }).click();
  await expect.poll(() => video.evaluate(el => (el as HTMLVideoElement).currentTime)).toBeGreaterThan(0);
  await page.getByRole('button', { name: 'Pause film', exact: true }).click();
  expect(await video.evaluate(el => (el as HTMLVideoElement).paused)).toBe(true);
  await expect(page.locator('.film-error')).toHaveCount(0);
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
