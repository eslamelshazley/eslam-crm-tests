import { test, expect } from '../fixtures';
import { hasSeller, NO_SELLER, login, openRail, openSubTab, openLead, setLang, expectLanguage, type Lang } from '../helpers';

/* Every seller screen, in both languages. A failure lists the exact strings that
   did not come from the dictionary, so it points at the missing entry. */
const LANGS: Lang[] = ['ar', 'en'];

test.describe('اللغة في كل الشاشات', () => {
  test.beforeEach(() => {
    test.skip(!hasSeller(), NO_SELLER);
  });

  for (const lang of LANGS) {
    test('شاشة الدخول — ' + lang, async ({ page }) => {
      await setLang(page, lang);
      await page.goto('/');
      await expect(page.locator('#login-form')).toBeVisible();
      await expectLanguage(page, lang);
    });

    test('تابات البايبلاين — ' + lang, async ({ page }) => {
      await setLang(page, lang);
      await login(page, 'seller');
      await openRail(page, 'leads');
      for (const tab of ['batch', 'campaign', 'longterm', 'follow', 'meet']) {
        await openSubTab(page, tab);
        await page.waitForTimeout(1200);
        await expectLanguage(page, lang);
      }
    });

    test('بانل الليد — ' + lang, async ({ page }) => {
      await setLang(page, lang);
      await login(page, 'seller');
      const { index } = await openLead(page);
      await expectLanguage(page, lang);
      for (const code of ['interested', 'meeting_set', 'future_potential']) {
        await page.locator('#f-status-' + index).selectOption(code);
        await page.waitForTimeout(500);
        await expectLanguage(page, lang);
      }
    });

    test('الكالندر والإشعارات والأدوات — ' + lang, async ({ page }) => {
      await setLang(page, lang);
      await login(page, 'seller');
      await openRail(page, 'cal');
      await expect(page.locator('.cal-cell[data-day]').first()).toBeVisible({ timeout: 25000 });
      await expectLanguage(page, lang);
      await openRail(page, 'notifs');
      await page.waitForTimeout(1500);
      await expectLanguage(page, lang);
      await openRail(page, 'tools');
      await page.waitForTimeout(800);
      await expectLanguage(page, lang);
    });

    test('إضافة عميل — ' + lang, async ({ page }) => {
      await setLang(page, lang);
      await login(page, 'seller');
      await openRail(page, 'leads');
      await page.click('[data-leadadd]');
      await expect(page.locator('#lead-add-pop')).toBeVisible();
      await expectLanguage(page, lang);
    });
  }
});
