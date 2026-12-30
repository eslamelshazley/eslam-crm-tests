import { test, expect } from '../fixtures';
import { hasSeller, NO_SELLER, login, openRail, openSubTab, noErrorCard } from '../helpers';

test.describe('تابات الفولو والميتنج', () => {
  test.beforeEach(() => {
    test.skip(!hasSeller(), NO_SELLER);
  });

  test('تاب الفولو بيفتح من غير أخطاء', async ({ page }) => {
    await login(page, 'seller');
    await openRail(page, 'leads');
    await openSubTab(page, 'follow');
    await page.waitForTimeout(1500);
    await noErrorCard(page);
    await expect(page.locator('[data-leadtab="follow"]')).toHaveClass(/on/);
  });

  test('تاب الميتنج بيفتح من غير أخطاء', async ({ page }) => {
    await login(page, 'seller');
    await openRail(page, 'leads');
    await openSubTab(page, 'meet');
    await page.waitForTimeout(1500);
    await noErrorCard(page);
    await expect(page.locator('[data-leadtab="meet"]')).toHaveClass(/on/);
  });

  test('تاب الاهتمام المستقبلي بيفتح من غير أخطاء', async ({ page }) => {
    await login(page, 'seller');
    await openRail(page, 'leads');
    await openSubTab(page, 'longterm');
    await page.waitForTimeout(1500);
    await noErrorCard(page);
    await expect(page.locator('[data-leadtab="longterm"]')).toHaveClass(/on/);
  });
});
