import { chromium } from 'playwright';
const b = await chromium.launch({ args: ['--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage'] });
const p = await b.newPage();

await p.addInitScript(() => { localStorage.setItem('theme', 'dark'); });
await p.setViewportSize({ width: 1280, height: 800 });
await p.goto('http://localhost:5173/', { waitUntil: 'networkidle', timeout: 12000 });
await p.waitForTimeout(400);
await p.screenshot({ path: '/tmp/final-desk-dark.png' });

await p.setViewportSize({ width: 390, height: 844 });
await p.goto('http://localhost:5173/', { waitUntil: 'networkidle', timeout: 8000 });
await p.waitForTimeout(400);
await p.screenshot({ path: '/tmp/final-mob-dark.png' });

await p.addInitScript(() => { localStorage.setItem('theme', 'light'); });
await p.setViewportSize({ width: 390, height: 844 });
await p.goto('http://localhost:5173/', { waitUntil: 'networkidle', timeout: 8000 });
await p.waitForTimeout(400);
await p.screenshot({ path: '/tmp/final-mob-light.png' });

console.log('done');
await b.close();
