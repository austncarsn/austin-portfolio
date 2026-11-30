import { expect, test } from '@playwright/test';
import { projects } from '../src/data/projects';
import pieces from '../src/redesign/pieces.json' with { type: 'json' };

test('hot dog falls once on the homepage and does not replay on navigation or reload', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/contact');
  await expect(page.locator('.hotdog-sky')).toHaveCount(0);
  await page.getByRole('link', { name: 'austin carson home', exact: true }).click();
  const dog = page.locator('.falling-hotdog');
  await expect(dog).toHaveCount(1, { timeout: 5000 });
  await expect.poll(() => dog.evaluate(el => el.getBoundingClientRect().y)).toBeGreaterThan(0);
  const before = (await dog.boundingBox())!.y;
  await expect.poll(async () => (await dog.boundingBox())!.y).toBeGreaterThan(before + 10);
  const bounds = (await dog.boundingBox())!;
  expect(bounds.x).toBeGreaterThanOrEqual(-4);
  expect(bounds.x + bounds.width).toBeLessThanOrEqual(379);
  await expect(page.locator('.hotdog-sky')).toHaveCSS('z-index', '-1');
  await expect(page.locator('.hotdog-sky')).toHaveCSS('pointer-events', 'none');
  await dog.dispatchEvent('animationend');
  await expect(dog).toHaveCount(0);
  await page.clock.install();
  await page.clock.fastForward(120000);
  await expect(page.locator('.hotdog-sky')).toHaveCount(0);
  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Work', exact: true }).click();
  await expect(page.locator('.hotdog-sky')).toHaveCount(0);
  await page.getByRole('link', { name: 'austin carson home', exact: true }).click();
  await page.clock.runFor(5000);
  await expect(page.locator('.hotdog-sky')).toHaveCount(0);
  await page.reload();
  await page.clock.runFor(5000);
  await expect(page.locator('.hotdog-sky')).toHaveCount(0);
});

test('hot dog pause, hidden tabs, and reduced motion remain respected', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  const dog = page.locator('.falling-hotdog');
  await expect(dog).toHaveCount(1, { timeout: 5000 });
  await page.getByRole('button', { name: 'Pause hot dog', exact: true }).click();
  await expect(dog).toHaveCSS('animation-play-state', 'paused');
  expect(await page.evaluate(() => localStorage.getItem('portfolio-hotdog-paused'))).toBe('true');
  await page.getByRole('button', { name: 'Resume hot dog', exact: true }).click();
  await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', { configurable: true, value: true });
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await expect(dog).toHaveCSS('animation-play-state', 'paused');
  await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', { configurable: true, value: false });
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await expect(dog).toHaveCSS('animation-play-state', 'running');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('.hotdog-sky')).toHaveCount(0);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect(page.locator('.hotdog-sky')).toHaveCount(0);
});

test('hero haze rises slowly while text stays still and motion pauses accessibly', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  const hero = page.locator('.home-intro');
  const copy = page.locator('.hero-copy');
  await expect(hero).toHaveAttribute('data-running', 'true');
  await expect(page.locator('.hero-mist span').first()).toHaveCSS('animation-play-state', 'running');
  await expect(page.locator('.hero-mist span')).toHaveCount(3);
  await expect(copy).toHaveCSS('transform', 'none');
  await page.evaluate(() => window.scrollTo(0, 220));
  await expect(copy).toHaveCSS('transform', 'none');
  await page.getByRole('button', { name: 'Pause atmosphere', exact: true }).click();
  await expect(hero).toHaveAttribute('data-running', 'false');
  await expect(page.locator('.hero-mist span').first()).toHaveCSS('animation-play-state', 'paused');
  const rise = await page.locator('.hero-mist span').first().evaluate(element => {
    const animation = element.getAnimations()[0];
    const duration = Number(animation.effect!.getTiming().duration);
    animation.currentTime = duration * .2;
    const lower = new DOMMatrix(getComputedStyle(element).transform).m42;
    animation.currentTime = duration * .7;
    const upper = new DOMMatrix(getComputedStyle(element).transform).m42;
    return { lower, upper, duration };
  });
  expect(rise.duration).toBeGreaterThanOrEqual(50000);
  expect(rise.upper).toBeLessThan(rise.lower - 100);
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(copy).toHaveCSS('transform', 'none');
  await page.getByRole('button', { name: 'Resume atmosphere', exact: true }).click();
  await page.locator('#contact').scrollIntoViewIfNeeded();
  await expect(hero).toHaveAttribute('data-running', 'false');
  await hero.scrollIntoViewIfNeeded();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(copy).toHaveCSS('transform', 'none');
  await expect(page.locator('.hero-mist span').first()).toHaveCSS('animation-name', 'none');
  await expect(page.getByRole('button', { name: /atmosphere/ })).toHaveCount(0);
});

test('sentence case and lowercase identity preserve project names and fonts', async ({ page }) => {
  for (const path of ['/', '/work', '/work/svg-converter', '/shop/lady-portrait', '/films', '/about', '/contact', '/history', '/playbook', '/workbench']) {
    await page.goto(path);
    await expect(page.locator('#root')).not.toBeEmpty();
    const rendered = await page.locator('#root').innerText();
    expect(rendered).not.toContain('Austin Carson');
    expect(await page.locator('h1').first().evaluate(el => getComputedStyle(el).textTransform)).toBe('none');
  }
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator('.intro-bottom')).toContainText('Design engineer working with');
  await expect(page.getByRole('button', { name: 'VectorStudio', exact: true })).toBeVisible();
  await expect(page.locator('.eyebrow').first()).toHaveText('INDEPENDENT PORTFOLIO & STUDIO');
  const fonts = await page.evaluate(() => performance.getEntriesByType('resource').map(entry => entry.name).filter(name => name.endsWith('.woff2')));
  expect(fonts.length).toBeGreaterThanOrEqual(2);
  expect(fonts.every(name => name.includes('/talivo-0.10.3/'))).toBe(true);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('austin carson');
});

test('homepage features three projects and links to the complete project index', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('austin carson');
  await expect(page.locator('.slide-title')).toHaveText(['VectorStudio', 'PromptVault', 'Montana Civic Data']);
  await expect(page.getByRole('link', { name: 'View all 23 projects', exact: true })).toHaveAttribute('href', '/work');
  await expect(page.locator('.piece-card')).toHaveCount(8);
  await expect(page.locator('.section-heading h2')).toHaveText(['SELECTED WORK', 'FILMS', 'THE ACCENTS', 'ABOUT', 'CONTACT']);
  await expect(page.locator('.section-heading .eyebrow')).toHaveCount(0);
  await expect(page.locator('.piece-card a[href="/shop/obsidian-profile"] img')).toHaveAttribute('src', '/storefront/tulip-relief.webp');
  expect(await page.locator('main > section').evaluateAll(elements => elements.map(el => el.id))).toEqual(['', 'work', 'films', 'shop', 'about', 'contact']);
  expect(await page.locator('link[rel="stylesheet"], style').evaluateAll(elements => elements.map(el => el.getAttribute('href') || el.getAttribute('data-vite-dev-id') || '').join(' '))).not.toContain('globals.css');
  await expect(page.locator('body')).not.toContainText('72%');
  await page.getByRole('link', { name: 'View all 23 projects', exact: true }).click();
  await expect(page.locator('.project-slide')).toHaveCount(23);
  for (const project of projects) await expect(page.getByRole('button', { name: project.title, exact: true })).toHaveCount(1);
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
      await expect(page.getByRole('heading', { name: 'Open items', exact: true })).toBeVisible();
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

test('Accents gallery scrolls by button and keyboard and links to the full catalog', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const gallery = page.getByRole('region', { name: 'Browse the studio pieces' });
  const previous = page.getByRole('button', { name: 'Previous piece' });
  const next = page.getByRole('button', { name: 'Next piece' });
  const scrollLeft = () => gallery.evaluate(el => el.scrollLeft);
  await expect(previous).toBeDisabled();
  await next.click();
  await expect.poll(scrollLeft).toBeGreaterThan(40);
  await expect(previous).toBeEnabled();
  await previous.click();
  await expect.poll(scrollLeft).toBeLessThanOrEqual(2);
  await gallery.focus();
  await page.keyboard.press('ArrowRight');
  await expect.poll(scrollLeft).toBeGreaterThan(40);
  await page.keyboard.press('End');
  await expect(next).toBeDisabled();
  const lastPiece = gallery.getByRole('link', { name: 'Daisy pin' });
  await expect(lastPiece).toBeInViewport();
  const railBounds = (await gallery.boundingBox())!;
  const lastBounds = (await lastPiece.boundingBox())!;
  expect(lastBounds.x).toBeGreaterThanOrEqual(railBounds.x - 1);
  expect(lastBounds.x + lastBounds.width).toBeLessThanOrEqual(railBounds.x + railBounds.width + 1);
  await page.keyboard.press('Home');
  await expect(previous).toBeDisabled();
  await expect(gallery).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(gallery.getByRole('link', { name: 'Lady portrait' })).toBeFocused();
  await gallery.getByRole('link', { name: 'Obsidian profile' }).click();
  await expect(page).toHaveURL(/\/shop\/obsidian-profile$/);
  await page.goBack();
  await page.getByRole('link', { name: 'View the collection' }).click();
  await expect(page).toHaveURL(/\/shop$/);
  await expect(page.locator('.shop-grid .piece-card')).toHaveCount(8);
});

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
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('austin carson');
  // macOS WebKit uses Option+Tab for links when full keyboard access is off.
  // https://github.com/microsoft/playwright/issues/5609
  await page.keyboard.press(browserName === 'webkit' && process.platform === 'darwin' ? 'Alt+Tab' : 'Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Work', exact: true }).click();
  await expect(page).toHaveURL(/\/work$/);
  await expect(page.locator('main')).toBeFocused();
  await page.getByRole('link', { name: 'austin carson home', exact: true }).click();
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
  await expect(page.getByText(/No projects match these filters/)).toBeVisible();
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
  await page.getByRole('link', { name: 'Read case study', exact: true }).click();
  await expect(page).toHaveURL(/\/work\/chronoflora-studio$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Chronoflora Studio');
});

test('featured case navigation follows the project index and updates canonical URLs', async ({ page }) => {
  await page.goto('/work/svg-converter');
  const next = page.getByRole('navigation', { name: 'Next project' }).getByRole('link');
  await expect(next).toHaveText('PromptVault');
  await next.click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('PromptVault');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://austincarson.dev/work/promptvault');
  await expect(next).toHaveText('Montana Civic Data');
  await next.click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Montana Civic Data');
  await expect(next).toHaveText('Chronoflora Studio');
});

test('category filters cover the full index and combine with shareable search', async ({ page }) => {
  await page.goto('/work');
  const groups = page.getByRole('group', { name: 'Filter projects' });
  const catalog = new Set<string>();
  let total = 0;
  for (const name of ['Tools', 'Design systems', 'Learning', 'Archives', 'Experiments']) {
    await groups.getByRole('button', { name, exact: true }).click();
    await expect(groups.getByRole('button', { name, exact: true })).toHaveAttribute('aria-pressed', 'true');
    const titles = await page.locator('.slide-title').allTextContents();
    expect(titles.length).toBeGreaterThan(0);
    titles.forEach(title => catalog.add(title));
    total += titles.length;
  }
  expect(catalog.size).toBe(23);
  expect(total).toBe(23);
  await page.goto('/work?category=tools&q=SVG+converter');
  await expect(page.locator('.slide-title')).toHaveText('VectorStudio');
  await expect(groups.getByRole('button', { name: 'Tools', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await groups.getByRole('button', { name: 'Learning', exact: true }).click();
  await expect(page.getByRole('status')).toHaveText('0 projects found');
  await page.reload();
  await expect(page.getByRole('searchbox')).toHaveValue('SVG converter');
  await page.getByRole('button', { name: 'Reset filters', exact: true }).click();
  await expect(page).toHaveURL(/\/work$/);
  await expect(page.locator('.project-slide')).toHaveCount(23);
  await expect(page.getByRole('searchbox')).toBeFocused();
  const colors = await page.locator('.project-slide').evaluateAll(slides => slides.map(slide => ({ featured: slide.getAttribute('data-featured') === 'true', edge: getComputedStyle(slide.querySelector('.slide-paper')!).borderLeftColor })));
  expect(colors.every(item => item.edge === (item.featured ? 'rgb(200, 58, 43)' : 'rgba(0, 0, 0, 0)'))).toBe(true);
});

test('sticky navigation remains visible and hash destinations clear the header', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const width of [375, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await page.getByRole('link', { name: 'Explore the work', exact: true }).click();
    const header = (await page.locator('.site-header').boundingBox())!;
    const work = (await page.locator('#work-heading').boundingBox())!;
    expect(header.y).toBe(0);
    expect(work.y).toBeGreaterThan(header.height);
    await expect(page.getByRole('navigation', { name: 'Main navigation' })).toBeVisible();
    await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Contact', exact: true }).click();
    await expect(page.locator('.contact-email')).toHaveAttribute('href', 'mailto:austncarsn@gmail.com');
    await expect(page.locator('.contact-email .ui-icon')).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  }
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
  await page.keyboard.press('Enter');
  await page.getByRole('button', { name: 'Next case', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Montana Civic Data', exact: true })).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('.project-slide[data-open="true"]')).toHaveCount(1);
  await page.getByRole('button', { name: 'Previous case', exact: true }).click();
  await expect(prompt).toHaveAttribute('aria-expanded', 'true');
  await expect(prompt).toBeFocused();
});

test('closed cases load lightweight thumbnails and open cases retain original previews', async ({ page }) => {
  const requests: string[] = [];
  page.on('request', request => requests.push(new URL(request.url()).pathname));
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const thumbnail = page.locator('#slide-svg-converter img');
  await thumbnail.scrollIntoViewIfNeeded();
  await expect.poll(() => thumbnail.evaluate(image => (image as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  expect(await thumbnail.evaluate(image => (image as HTMLImageElement).currentSrc)).toContain('/assets/optimized/');
  expect(requests).not.toContain('/project-screenshots/svg-converter.png');
  await page.getByRole('button', { name: 'VectorStudio', exact: true }).click();
  await expect(page.locator('.slide-preview img')).toHaveAttribute('src', '/project-screenshots/svg-converter.png');
  await expect.poll(() => requests.includes('/project-screenshots/svg-converter.png')).toBe(true);
});

test('Gazpacho stays stationary with quiet gestures and no desert backdrop', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.addInitScript(() => {
    let seed = 19;
    Math.random = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  });
  await page.clock.install();
  await page.goto('/');
  const scene = page.locator('.gazpacho-journey');
  await page.evaluate(() => document.fonts.ready);
  await scene.scrollIntoViewIfNeeded();
  await expect(scene).toHaveAttribute('data-running', 'true');
  await expect(scene.locator('svg:not(.ui-icon), .desert-stage, .gazpacho-route')).toHaveCount(0);
  await expect(scene).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  const activities = new Set<string>();
  const positions = new Set<string>();
  for (let second = 0; second < 80; second += 2) {
    await page.clock.runFor(2000);
    activities.add((await scene.getAttribute('data-activity'))!);
    const sprite = (await page.locator('.gazpacho-sprite').boundingBox())!;
    const anchor = (await scene.boundingBox())!;
    positions.add(Math.round(sprite.x - anchor.x) + ':' + Math.round(sprite.y - anchor.y));
  }
  expect(activities.has('nod')).toBe(true);
  expect([...activities].every(activity => ['idle', 'nod', 'wave', 'look', 'inspect'].includes(activity))).toBe(true);
  expect(positions.size).toBe(1);
  await page.getByRole('button', { name: 'Pause Gazpacho', exact: true }).click();
  await expect(scene).toHaveAttribute('data-running', 'false');
  const frame = await scene.getAttribute('data-frame');
  await page.clock.runFor(10000);
  expect(await scene.getAttribute('data-frame')).toBe(frame);
  await page.getByRole('button', { name: 'Resume Gazpacho', exact: true }).click();
  await expect(scene).toHaveAttribute('data-running', 'true');
  await page.locator('#contact').scrollIntoViewIfNeeded();
  await expect(scene).toHaveAttribute('data-running', 'false');
  await scene.scrollIntoViewIfNeeded();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(scene).toHaveAttribute('data-reduced', 'true');
  await expect(scene).toHaveAttribute('data-activity', 'idle');
  await expect(scene).toHaveAttribute('data-frame', '0');
  await expect(page.getByRole('button', { name: 'Pause Gazpacho', exact: true })).toHaveCount(0);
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

test('every film plays on request with the correct caption track or silent label', async ({ page }) => {
  const soundtracks = new Map([
    ['Cosmic stardust', 'cosmic-stardust'],
    ['Celestial ram', 'celestial-ram'],
    ['Amethyst orbit', 'amethyst-orbit'],
  ]);
  await page.goto('/films');
  for (const title of ['Cosmic stardust', 'Celestial ram', 'Amethyst orbit', 'Ethereal flames', 'Retro racing thrills', 'Peaceful panda moments']) {
    await page.getByRole('button', { name: `Select ${title}`, exact: true }).click();
    const video = page.locator('video');
    await expect(video).toHaveCount(1);
    await expect.poll(() => video.evaluate(el => (el as HTMLVideoElement).readyState)).toBeGreaterThanOrEqual(1);
    expect(await video.evaluate(el => (el as HTMLVideoElement).paused)).toBe(true);
    const dimensions = await video.evaluate(el => { const v = el as HTMLVideoElement; return { actual: v.videoWidth / v.videoHeight, declared: v.width / v.height }; });
    expect(dimensions.actual).toBeCloseTo(dimensions.declared, 3);
    const soundtrack = soundtracks.get(title);
    const track = video.locator('track[kind="captions"]');
    if (soundtrack) {
      await expect(track).toHaveAttribute('src', `/assets/films/${soundtrack}.en.vtt`);
      await expect(track).toHaveAttribute('srclang', 'en');
      await expect(track).toHaveAttribute('label', 'English');
      await track.evaluate(el => { (el as HTMLTrackElement).track.mode = 'showing'; });
      await expect.poll(() => track.evaluate(el => (el as HTMLTrackElement).track.cues?.length ?? 0)).toBeGreaterThan(0);
    } else {
      await expect(track).toHaveCount(0);
      await expect(page.locator('#film-description')).toContainText('Silent film.');
    }
    await page.getByRole('button', { name: 'Play film', exact: true }).click();
    await expect.poll(() => video.evaluate(el => (el as HTMLVideoElement).currentTime)).toBeGreaterThan(0);
    await page.getByRole('button', { name: 'Pause film', exact: true }).click();
    if (soundtrack) {
      await expect.poll(() => track.evaluate(el => (el as HTMLTrackElement).track.activeCues?.length ?? 0)).toBe(1);
    }
    expect(await video.evaluate(el => (el as HTMLVideoElement).paused)).toBe(true);
    await expect(page.locator('.film-error')).toHaveCount(0);
  }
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
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('austin carson');
    await expect(page.locator('main.app-shell')).toHaveCount(0);
  });
}
