// Screenshots the built site for the README. Run by screenshots.yml.
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

const BASE = 'http://localhost:4321';
const OUT = 'docs/screenshots';
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const desktop = { width: 1440, height: 900 };
const phone = { width: 390, height: 844 };

async function shot(path, file, viewport, { fullPage = true, click } = {}) {
  const page = await browser.newPage({ viewport });
  await page.goto(BASE + path, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  if (click) {
    await page.click(click);
    await page.waitForTimeout(1500);
  }
  await page.screenshot({ path: `${OUT}/${file}`, fullPage });
  await page.close();
}

await shot('/', 'home.png', desktop);
await shot('/series/sql-server/', 'home-traced.png', desktop, { fullPage: false, click: '.trace' });
await shot('/', 'home-mobile.png', phone);
await shot('/posts/ProjectionsInClickhouse/', 'post.png', desktop, { fullPage: false });
await shot('/posts/ProjectionsInClickhouse/', 'post-mobile.png', phone, { fullPage: false });
await shot('/series/clickhouse/', 'series.png', desktop, { fullPage: false });
await shot('/search/?q=partition', 'search.png', desktop, { fullPage: false });

await browser.close();
console.log('Screenshots saved to', OUT);
