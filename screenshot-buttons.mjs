import puppeteer from 'puppeteer';
import { existsSync, mkdirSync } from 'fs';
import { join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const url = process.argv[2] || 'http://localhost:3000';

const dir = join(__dirname, 'temporary screenshots');
if (!existsSync(dir)) mkdirSync(dir, { recursive: true });

const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
await page.goto(url, { waitUntil: 'networkidle2', timeout: 30000 });
await new Promise(r => setTimeout(r, 1000));

// Hero buttons area (crop around hero-actions + nav)
const heroBox = await page.evaluate(() => {
  const el = document.querySelector('.hero-actions');
  const r = el.getBoundingClientRect();
  return { x: r.x - 20, y: r.y - 20, width: r.width + 40, height: r.height + 40 };
});
await page.screenshot({ path: join(dir, 'btn-hero-actions.png'), clip: heroBox });

// Nav button
const navBox = await page.evaluate(() => {
  const el = document.querySelector('.nav-cta');
  const r = el.getBoundingClientRect();
  return { x: r.x - 20, y: r.y - 20, width: r.width + 40, height: r.height + 40 };
});
await page.screenshot({ path: join(dir, 'btn-nav-cta.png'), clip: navBox });

// Hover state on btn-primary
await page.hover('.btn-primary');
await new Promise(r => setTimeout(r, 500));
await page.screenshot({ path: join(dir, 'btn-hero-actions-hover.png'), clip: heroBox });

// Scroll to phone CTA section
await page.evaluate(() => {
  document.getElementById('contact').scrollIntoView();
});
await new Promise(r => setTimeout(r, 1500));

const phoneBox = await page.evaluate(() => {
  const el = document.getElementById('phoneBtn');
  const r = el.getBoundingClientRect();
  return { x: Math.max(r.x + window.scrollX - 30, 0), y: Math.max(r.y + window.scrollY - 30, 0), width: r.width + 60, height: r.height + 60 };
});
await page.screenshot({ path: join(dir, 'btn-phone-cta.png'), clip: phoneBox });

await page.hover('#phoneBtn');
await new Promise(r => setTimeout(r, 500));
await page.screenshot({ path: join(dir, 'btn-phone-cta-hover.png'), clip: phoneBox });

await browser.close();
console.log('Done');
