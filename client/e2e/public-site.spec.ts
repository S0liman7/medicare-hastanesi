import { expect, test } from '@playwright/test';
import { usePrefs } from './helpers';

test.describe('public site behaviour', () => {
  test.skip(
    ({ isMobile }) => isMobile,
    'desktop interactions; the phone project covers layout via axe',
  );

  test('switching to Arabic flips the layout and survives a reload', async ({ page }) => {
    await usePrefs(page, 'tr', 'light');
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Sağlığınız için doğru hekim, doğru zamanda.',
    );
    await page.getByRole('button', { name: 'Dil' }).click();
    await page.getByRole('menuitem', { name: 'العربية' }).click();
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'الطبيب المناسب لصحتك، في الوقت المناسب.',
    );
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
  });

  test('the theme toggle switches and remembers dark mode', async ({ page }) => {
    await usePrefs(page, 'en', 'light');
    await page.goto('/');
    await page.getByRole('button', { name: 'Switch to dark theme' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  });

  test('Ctrl+K search is Turkish-aware and opens the booking page for a doctor', async ({
    page,
  }) => {
    await usePrefs(page, 'tr', 'light');
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Doktorlarımız' })).toBeVisible();
    await page.keyboard.press('Control+k');
    const input = page.getByPlaceholder('Bölüm, doktor veya sayfa arayın…');
    await expect(input).toBeVisible();
    await input.fill('BOĞAZ kulak');
    await expect(
      page.getByRole('option', { name: 'Kulak Burun Boğaz (KBB)', exact: true }),
    ).toBeVisible();
    await input.fill('ayse yildirim');
    const doctor = page.getByRole('option', { name: /Ayşe Yıldırım/ });
    await expect(doctor).toBeVisible();
    await doctor.click();
    await expect(page).toHaveURL(/\/randevu\?doktor=ayse-yildirim$/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Randevu');
  });

  test('menu links scroll to their section', async ({ page }) => {
    await usePrefs(page, 'tr', 'light');
    await page.goto('/');
    await page
      .getByRole('navigation', { name: 'Ana menü' })
      .first()
      .getByRole('link', { name: 'Sık Sorulanlar' })
      .click();
    await expect(page).toHaveURL(/#sss$/);
    await expect(page.getByRole('heading', { name: 'Sık sorulan sorular' })).toBeInViewport();
  });

  for (const lang of ['en', 'ar'] as const) {
    test(`the doctor carousel pages forward (${lang})`, async ({ page }) => {
      await usePrefs(page, lang, 'light');
      await page.goto('/#doktorlar');
      const track = page.locator('#doktorlar ul').first();
      await expect(track.locator('li').first()).toBeVisible();
      const next = page.getByRole('button', { name: lang === 'ar' ? 'التالي' : 'Next' });
      await expect(next).toBeEnabled();
      await next.click();
      await expect.poll(() => track.evaluate((el) => Math.abs(el.scrollLeft))).toBeGreaterThan(100);
    });
  }

  test('MediAsistan opens with the disclaimer, answers a chip, and closes with Escape', async ({
    page,
  }) => {
    await usePrefs(page, 'tr', 'light');
    await page.goto('/');
    await page.getByRole('button', { name: 'MediAsistan ile Konuş' }).first().click();
    const panel = page.getByRole('dialog', { name: 'MediAsistan' });
    await expect(panel).toBeVisible();
    await expect(panel).toContainText('MediAsistan bir yardımcıdır, doktor değildir.');
    await panel.getByRole('button', { name: 'Hangi bölüme gitmeliyim?' }).click();
    await expect(panel).toContainText('5. aşamada');
    await page.keyboard.press('Escape');
    await expect(panel).toBeHidden();
  });

  test('every emergency link dials 112 and the map loads only on request', async ({ page }) => {
    await usePrefs(page, 'tr', 'light');
    await page.goto('/#ulasim');
    const hrefs = await page
      .locator('a', { hasText: /112/ })
      .evaluateAll((links) => links.map((a) => a.getAttribute('href')));
    expect(hrefs.length).toBeGreaterThanOrEqual(3);
    expect(new Set(hrefs)).toEqual(new Set(['tel:112']));
    await expect(page.locator('iframe')).toHaveCount(0);
    await page.getByRole('button', { name: 'Haritayı yükle' }).click();
    await expect(page.locator('iframe')).toHaveAttribute(
      'src',
      /openstreetmap\.org\/export\/embed/,
    );
  });

  test('unknown pages show a 404 with a way home', async ({ page }) => {
    await usePrefs(page, 'en', 'light');
    await page.goto('/no-such-page');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Page not found');
    await page.getByRole('link', { name: 'Back to the home page' }).click();
    await expect(page).toHaveURL(/\/$/);
  });
});
