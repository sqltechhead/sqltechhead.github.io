// Screenshots the built site for the README. Run by screenshots.yml.
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

const BASE = 'http://localhost:4000';
const OUT = 'docs/screenshots';
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();

async function open(path, viewport) {
  const page = await browser.newPage({ viewport, deviceScaleFactor: 1 });
  await page.goto(BASE + path, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(500);
  return page;
}

const desktop = { width: 1440, height: 900 };
const phone = { width: 390, height: 844 };

// Home
let page = await open('/', desktop);
await page.screenshot({ path: `${OUT}/home-desktop.png`, fullPage: true });
const postHref = await page.getAttribute('.report-row a', 'href');
const clickhouse = page.locator('.report-key', { hasText: 'CLICKHOUSE' });
if (await clickhouse.count()) {
  await clickhouse.first().click();
  await page.waitForTimeout(200);
  await page.locator('#latest').screenshot({ path: `${OUT}/home-filtered.png` });
}
await page.close();

page = await open('/', phone);
await page.screenshot({ path: `${OUT}/home-mobile.png`, fullPage: true });
await page.close();

// The newest post
page = await open(postHref, { width: 1440, height: 2200 });
await page.screenshot({ path: `${OUT}/post-desktop.png` });
await page.close();

page = await open(postHref, phone);
await page.screenshot({ path: `${OUT}/post-mobile.png`, fullPage: false });
await page.close();

// Archive
page = await open('/archives/', desktop);
await page.screenshot({ path: `${OUT}/archives.png` });
await page.close();

await browser.close();
console.log('Screenshots saved to', OUT);
