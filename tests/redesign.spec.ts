import { expect, test, type Locator } from '@playwright/test';
import { projects } from '../src/data/projects';
import pieces from '../src/redesign/pieces.json' with { type: 'json' };

test('the studio shelf contains personal objects and a direct link to Projects', async ({ page }) => {
  await page.goto('/');
  const hero = page.locator('.home-intro');
  await expect(hero.getByRole('heading', { name: 'austin carson' })).toBeVisible();
  await expect(hero.getByRole('link', { name: 'View projects' })).toHaveAttribute('href', '/work');
  await expect(page.getByRole('button', { name: /pause|resume|turn off animation/i })).toHaveCount(0);
  await expect(page.locator('.hero-mist, .falling-hotdog')).toHaveCount(0);
  await expect(page.locator('main #project-index, main #accents-gallery, main video, main a[href^="/work/"]')).toHaveCount(0);
  await expect(page.locator('main')).not.toContainText(/selected work/i);
  await expect(hero.getByRole('link', { name: 'Get in touch' })).toHaveAttribute('href', 'mailto:austncarsn@gmail.com');
  expect(await page.evaluate(() => performance.getEntriesByType('resource')
    .filter(entry => /\/(project-screenshots\/|assets\/optimized\/|src\/data\/projects\.ts)/.test(entry.name)))).toHaveLength(0);
  const shelf = hero.getByRole('img', { name: /crystal banana/i });
  await expect(shelf).toHaveAccessibleName(/candle/i);
  await expect(shelf).toHaveAccessibleName(/panda/i);
  await expect(shelf).toHaveAccessibleName(/Gazpacho/i);
  await expect(hero.locator('.shelf-object')).toHaveCount(3);
  await expect(hero).toContainText(/pathology lab/i);
  await expect(hero).not.toContainText('Design engineer working with');
});

test('Gazpacho greets once, settles on the shelf, and respects reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  const scene = page.locator('.gazpacho-journey');
  const sprite = scene.locator('.gazpacho-sprite');
  await scene.scrollIntoViewIfNeeded();
  await expect(scene).toHaveAttribute('data-settled', 'true', { timeout: 8000 });
  await expect(scene).toHaveAttribute('data-running', 'false');
  await expect(sprite).toHaveCSS('animation-name', 'none');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload();
  await expect(scene).toBeVisible();
  await expect(scene).toHaveAttribute('data-running', 'false');
  await expect(sprite).toHaveCSS('animation-name', 'none');
});

test('sentence case and lowercase identity preserve project names and fonts', async ({ page }) => {
  for (const path of ['/', '/work', '/work/svg-converter', '/shop/lady-portrait', '/films', '/about', '/contact', '/history', '/playbook', '/workbench']) {
    await page.goto(path);
    await expect(page.locator('#root')).not.toBeEmpty();
    const rendered = await page.locator('#root').innerText();
    expect(rendered).not.toContain('Austin Carson');
  }
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  const fonts = await page.evaluate(() => performance.getEntriesByType('resource').map(entry => entry.name).filter(name => name.endsWith('.woff2')));
  expect(fonts.length).toBeGreaterThanOrEqual(2);
  expect(fonts.every(name => name.includes('/talivo-0.10.3/'))).toBe(true);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('austin carson');
  await expect(page.getByRole('heading', { level: 1 })).toHaveCSS('text-transform', 'none');
});

test('the homepage links directly to the complete project index', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('main').getByRole('heading', { level: 1 })).toHaveText('austin carson');
  expect(await page.locator('link[rel="stylesheet"], style').evaluateAll(elements => elements.map(el => el.getAttribute('href') || el.getAttribute('data-vite-dev-id') || '').join(' '))).not.toContain('globals.css');
  await page.locator('main').getByRole('link', { name: 'View projects' }).click();
  await expect(page).toHaveURL(/\/work$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('PROJECTS');
  await expect(page.locator('.project-slide')).toHaveCount(projects.length);
  for (const project of projects) {
    await expect(page.getByRole('button', { name: project.title, exact: true })).toHaveCount(1);
  }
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
    await expect(page.getByRole('link', { name: 'Back to projects', exact: true })).toHaveAttribute('href', '/work');
    expect(await page.locator('main').innerText()).not.toMatch(/[\u2013\u2014]/);
    expect(errors).toEqual([]);
  });
}

test('Accents gallery scrolls by button and keyboard and opens individual pieces', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/shop');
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
  const lastPiece = gallery.getByRole('link', { name: 'Daisy pin', exact: true });
  await expect(lastPiece).toBeInViewport();
  const railBounds = (await gallery.boundingBox())!;
  const lastBounds = (await lastPiece.boundingBox())!;
  expect(lastBounds.x).toBeGreaterThanOrEqual(railBounds.x - 1);
  expect(lastBounds.x + lastBounds.width).toBeLessThanOrEqual(railBounds.x + railBounds.width + 1);
  await page.keyboard.press('Home');
  await expect(previous).toBeDisabled();
  await expect(gallery).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(gallery.getByRole('link', { name: 'Lady portrait', exact: true })).toBeFocused();
  await gallery.getByRole('link', { name: 'Obsidian profile', exact: true }).click();
  await expect(page).toHaveURL(/\/shop\/obsidian-profile$/);
  await page.goBack();
  await expect(page).toHaveURL(/\/shop$/);
  await expect(page.locator('#accents-gallery .piece-card')).toHaveCount(8);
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
  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Projects', exact: true }).click();
  await expect(page).toHaveURL(/\/work$/);
  await expect(page.locator('main')).toBeFocused();
  await page.getByRole('link', { name: 'austin carson home', exact: true }).click();
  await page.locator('.home-intro').getByRole('link', { name: 'View projects' }).click();
  await expect(page.locator('main')).toBeFocused();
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
  await query.fill('Chronoflora Studio');
  await expect(page.locator('.project-slide')).toHaveCount(1);
  await page.getByRole('button', { name: 'Chronoflora Studio', exact: true }).focus();
  await page.keyboard.press('Enter');
  await page.getByRole('link', { name: 'Read case study', exact: true }).click();
  await expect(page).toHaveURL(/\/work\/chronoflora-studio$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Chronoflora Studio');
});

test('a filtered case returns to the matching project with search and keyboard focus intact', async ({ page }) => {
  const query = '?category=design-systems&q=Korwin';
  await page.goto('/projects' + query);
  const trigger = page.getByRole('button', { name: 'Korwin Design System', exact: true });
  await trigger.click();
  await page.getByRole('link', { name: 'Read case study' }).click();
  await expect(page).toHaveURL('/work/korwin-design-system');
  await page.getByRole('link', { name: 'Back to projects' }).click();
  await expect(page).toHaveURL('/work' + query);
  await expect(trigger).toBeFocused();
  await expect(trigger).toBeInViewport();
  await expect(page.getByRole('searchbox')).toHaveValue('Korwin');
  await expect(page.getByRole('button', { name: 'Design systems', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('searchbox').fill('Kor');
  await expect(page.getByRole('searchbox')).toHaveValue('Kor');
  await expect(page.getByRole('searchbox')).toBeFocused();
});

test('old homepage section links open the corresponding page', async ({ page }) => {
  for (const hash of ['projects', 'selected-work', 'project-index']) {
    await page.goto('/#' + hash);
    await expect(page).toHaveURL('/work');
  }
  for (const route of ['work', 'films', 'shop', 'about', 'contact']) {
    await page.goto('/#' + route);
    await expect(page).toHaveURL(new RegExp('/' + route + '$'));
    await expect(page.locator('main h1')).toBeVisible();
  }
});

type Gesture = { dx: number; dy?: number; fingers?: number; startX?: number };

async function swipe(target: Locator, gesture: Gesture) {
  await target.evaluate((element, { dx, dy = 0, fingers = 1, startX }) => {
    const x = startX ?? (dx < 0 ? 250 : 100);
    // Desktop Firefox does not expose a Touch constructor. Dispatch the same
    // contacts and changedTouches lists delivered by a browser touch sequence.
    const dispatch = (name: string, offset: number) => {
      const contacts = Array.from({ length: fingers }, (_, i) => ({
        target: element, identifier: i + 1,
        clientX: x + i * 10 + offset * dx,
        clientY: 250 + i * 10 + offset * dy,
      }));
      const event = new Event(name, { bubbles: true, cancelable: true });
      Object.defineProperties(event, {
        touches: { value: name === 'touchend' ? [] : contacts },
        targetTouches: { value: name === 'touchend' ? [] : contacts },
        changedTouches: { value: contacts },
      });
      element.dispatchEvent(event);
    };
    dispatch('touchstart', 0);
    dispatch('touchmove', 1);
    dispatch('touchend', 1);
  }, gesture);
}

test('horizontal swipes move between pages in order and stop at the ends', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/');
  const main = page.locator('main');
  await expect(main.getByRole('heading', { name: 'austin carson' })).toBeVisible();
  await swipe(main, { dx: 140 });
  await expect(page).toHaveURL(/\/$/);
  for (const route of ['work', 'films', 'shop', 'about', 'contact']) {
    await swipe(main, { dx: -140 });
    await expect(page).toHaveURL(new RegExp('/' + route + '$'));
  }
  await swipe(main, { dx: -140 });
  await expect(page).toHaveURL(/\/contact$/);
  await swipe(main, { dx: 140 });
  await expect(page).toHaveURL(/\/about$/);
  await page.goBack();
  await expect(page).toHaveURL(/\/contact$/);
});

test('swiping preserves scrolling, controls, selections and detail pages', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/work');
  const main = page.locator('main');
  await swipe(page.getByRole('searchbox'), { dx: -140 });
  for (const gesture of [
    { dx: -30 }, { dx: -120, dy: 190 }, { dx: -140, fingers: 2 }, { dx: 140, startX: 8 },
  ]) await swipe(main, gesture);
  await expect(page).toHaveURL(/\/work$/);
  await page.locator('main h1').evaluate(el => {
    const range = document.createRange();
    range.selectNodeContents(el);
    window.getSelection()!.removeAllRanges();
    window.getSelection()!.addRange(range);
  });
  await swipe(main, { dx: -140 });
  await expect(page).toHaveURL(/\/work$/);
  await page.goto('/shop');
  await swipe(page.getByRole('region', { name: 'Browse the studio pieces' }), { dx: -140 });
  await expect(page).toHaveURL(/\/shop$/);
  await page.goto('/films');
  await swipe(page.locator('video'), { dx: -140 });
  await expect(page).toHaveURL(/\/films$/);
  await page.goto('/work/svg-converter');
  await swipe(main, { dx: -140 });
  await expect(page).toHaveURL(/\/work\/svg-converter$/);
});

test('trackpad gestures turn one page per gesture and leave gallery scrolling alone', async ({ page }) => {
  await page.goto('/');
  const main = page.locator('main');
  await expect(main.getByRole('heading', { level: 1 })).toBeVisible();
  await main.dispatchEvent('wheel', { deltaX: 120, deltaY: 3 });
  await expect(page).toHaveURL(/\/work$/);
  await main.dispatchEvent('wheel', { deltaX: 100, deltaY: 1 });
  await expect(page).toHaveURL(/\/work$/);
  await page.goto('/shop');
  const gallery = page.getByRole('region', { name: 'Browse the studio pieces' });
  await gallery.dispatchEvent('wheel', { deltaX: 140, deltaY: 0 });
  await expect(page).toHaveURL(/\/shop$/);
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
  expect(catalog.size).toBe(projects.length);
  expect(total).toBe(projects.length);
  await page.goto('/work?category=tools&q=SVG+converter');
  await expect(page.locator('.slide-title')).toHaveText('VectorStudio');
  await expect(groups.getByRole('button', { name: 'Tools', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await groups.getByRole('button', { name: 'Learning', exact: true }).click();
  await expect(page.getByRole('status')).toHaveText('0 projects found');
  await page.reload();
  await expect(page.getByRole('searchbox')).toHaveValue('SVG converter');
  await page.getByRole('button', { name: 'Reset filters', exact: true }).click();
  await expect(page).toHaveURL(/\/work$/);
  await expect(page.locator('.project-slide')).toHaveCount(projects.length);
  await expect(page.getByRole('searchbox')).toBeFocused();
});

test('sticky navigation remains visible and page titles clear the header', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const width of [375, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await page.getByRole('link', { name: 'View projects', exact: true }).click();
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
  await page.goto('/work');
  const row = page.locator('.slide-row').filter({ has: page.locator('#slide-svg-converter') });
  const thumbnail = row.locator('img');
  await thumbnail.scrollIntoViewIfNeeded();
  await expect.poll(() => thumbnail.evaluate(image => (image as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  expect(await thumbnail.evaluate(image => (image as HTMLImageElement).currentSrc)).toContain('/assets/optimized/');
  expect(requests).not.toContain('/project-screenshots/svg-converter.png');
  const button = row.getByRole('button', { name: 'VectorStudio', exact: true });
  await expect(button).toHaveText('VectorStudio');
  await expect(button).toHaveAccessibleDescription('SVG converter');
  await row.click({ position: { x: 20, y: 32 } });
  await expect(page.locator('.slide-preview img')).toHaveAttribute('src', '/project-screenshots/svg-converter.png');
  await expect.poll(() => requests.includes('/project-screenshots/svg-converter.png')).toBe(true);
});

test('About contains two supported paragraphs and the intended font loads locally', async ({ page }) => {
  await page.goto('/about');
  await expect(page.locator('.about-biography > p')).toHaveCount(2);
  await expect(page.locator('.about-biography')).toContainText('I live in Missoula, Montana, where I work in a pathology lab.');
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
  const portfolioBackground = await page.locator('html').evaluate(el => getComputedStyle(el).backgroundColor);
  await page.getByRole('navigation', { name: 'Main navigation' }).locator('a[href="/films"]').click();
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
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).backgroundColor)).toBe(portfolioBackground);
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

test('studio marks sign their respective portfolio sections and standalone pages', async ({ page, request }) => {
  await page.goto('/');
  const placements = [
    ['/', 'header .brand-icon', 'counterform'],
    ['/work', 'main', 'serial-section'],
    ['/shop', 'main', 'selvedge'],
    ['/about', 'main', 'intaglio'],
    ['/', 'footer .wordmark', 'gazpacho'],
  ] as const;
  for (const [route, scope, name] of placements) {
    await page.goto(route);
    const mark = page.locator(scope).locator(`.studio-mark--${name}`);
    await expect(mark).toBeVisible();
    await expect(mark).toHaveAttribute('aria-hidden', 'true');
    const mask = await mark.evaluate(el => getComputedStyle(el, '::before').maskImage);
    expect(mask).toContain(`/assets/studio-marks/${name}.svg`);
    const asset = await request.get(`/assets/studio-marks/${name}.svg`);
    expect(asset.ok()).toBe(true);
    expect(asset.headers()['content-type']).toContain('image/svg+xml');
  }
  await expect(page.locator('#studio-marks, a[href*="#studio-marks"]')).toHaveCount(0);
  await page.locator('footer .wordmark').click();
  await expect(page).toHaveURL(/\/$/);
});
