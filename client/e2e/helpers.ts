import type { Page } from '@playwright/test';

export type Lang = 'tr' | 'en' | 'ar';
export type Theme = 'light' | 'dark';

/** Seeds language and theme for a fresh browser (a reload keeps what the page saved). */
export async function usePrefs(page: Page, lang: Lang, theme: Theme) {
  await page.addInitScript(
    ([l, t]) => {
      if (!localStorage.getItem('mc-prefs'))
        localStorage.setItem('mc-prefs', JSON.stringify({ lang: l, theme: t }));
    },
    [lang, theme],
  );
}

/** Scrolls to the bottom and back so scroll-triggered reveals and counters have run. */
export async function scrollThrough(page: Page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 400) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    await new Promise((r) => setTimeout(r, 700));
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(400);
}
