import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { scrollThrough, usePrefs } from './helpers';

/** Every route of phase 1, in all languages and both themes (desktop + phone projects). */
const ROUTES = ['/', '/tasarim', '/giris', '/randevu', '/kvkk', '/olmayan-sayfa'];

for (const lang of ['tr', 'en', 'ar'] as const) {
  for (const theme of ['light', 'dark'] as const) {
    test.describe(`${lang} / ${theme}`, () => {
      for (const route of ROUTES) {
        test(`axe: ${route}`, async ({ page }) => {
          await usePrefs(page, lang, theme);
          const errors: string[] = [];
          page.on('pageerror', (error) => errors.push(String(error)));
          await page.goto(route);
          await expect(page.locator('h1').first()).toBeVisible();
          await expect(page.locator('html')).toHaveAttribute('lang', lang);
          await expect(page.locator('html')).toHaveAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
          await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
          await page.waitForLoadState('networkidle');
          await scrollThrough(page);

          const results = await new AxeBuilder({ page })
            .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
            .analyze();
          const summary = results.violations.map(
            (v) =>
              `${v.id} (${v.nodes.length}): ${v.nodes
                .slice(0, 3)
                .map((n) => n.target.join(' '))
                .join(' | ')}`,
          );
          expect(summary, summary.join('\n')).toEqual([]);

          const overflow = await page.evaluate(
            () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
          );
          expect(overflow, 'no sideways page scroll').toBeLessThanOrEqual(0);
          expect(errors).toEqual([]);
        });
      }
    });
  }
}
