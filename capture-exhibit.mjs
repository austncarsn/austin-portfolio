import { chromium } from 'playwright';

const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage'] });
const page = await browser.newPage();
await page.setViewportSize({ width: 1280, height: 900 });
await page.goto('http://localhost:5173/work/signal-arcade', { waitUntil: 'networkidle', timeout: 15000 });
await page.waitForSelector('.case-study-interactive-exhibit', { timeout: 10000 });
const exhibit = page.locator('.case-study-interactive-exhibit');
await exhibit.scrollIntoViewIfNeeded();
await page.waitForTimeout(1800);

// Screenshot the full arcade-split (both panels together, natural padding)
await exhibit.screenshot({ path: '/tmp/signal-arcade-updated.png' });

// Also screenshot just the arcade-split inner content for a tighter crop
const split = page.locator('.arcade-split');
await split.screenshot({ path: '/tmp/signal-arcade-split.png' });

console.log('done');
await browser.close();
