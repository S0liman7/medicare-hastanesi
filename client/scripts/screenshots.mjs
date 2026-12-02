/**
 * Full-page screenshots for phase reviews.
 *   node scripts/screenshots.mjs [baseUrl] [outDir] [routes...]
 * Uses the installed Google Chrome (no browser download). Scrolls each page to
 * the bottom first so scroll-triggered animations have run before the capture.
 */
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { chromium } from '@playwright/test';

const [baseUrl = 'http://localhost:5173', outDir = '../docs/screenshots/phase-1', ...routeArgs] =
  process.argv.slice(2);
const routes = routeArgs.length ? routeArgs : ['/'];
const combos = [
  ['tr', 'light', 'desktop'],
  ['tr', 'dark', 'desktop'],
  ['en', 'light', 'desktop'],
  ['ar', 'light', 'desktop'],
  ['ar', 'dark', 'phone'],
  ['tr', 'light', 'phone'],
];
const viewports = { desktop: { width: 1440, height: 900 }, phone: { width: 390, height: 844 } };

mkdirSync(outDir, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });

for (const route of routes) {
  for (const [lang, theme, device] of combos) {
    const context = await browser.newContext({
      viewport: viewports[device],
      deviceScaleFactor: device === 'phone' ? 2 : 1,
      isMobile: device === 'phone',
      hasTouch: device === 'phone',
    });
    await context.addInitScript(
      ([l, t]) => localStorage.setItem('mc-prefs', JSON.stringify({ lang: l, theme: t })),
      [lang, theme],
    );
    const page = await context.newPage();
    await page.goto(new URL(route, baseUrl).toString(), { waitUntil: 'networkidle' });
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 300) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 200));
      }
      await new Promise((r) => setTimeout(r, 800));
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(1500);
    const hidden = await page.evaluate(
      () =>
        [...document.querySelectorAll('main [style*="opacity"]')].filter(
          (el) => Number(getComputedStyle(el).opacity) < 0.99,
        ).length,
    );
    if (hidden) console.warn(`  ${hidden} element(s) still mid-animation`);
    const name = `${route === '/' ? 'home' : route.replace(/\W+/g, '')}-${lang}-${theme}-${device}.png`;
    await page.screenshot({ path: join(outDir, name), fullPage: true });
    console.log('saved', name);
    await context.close();
  }
}
await browser.close();
