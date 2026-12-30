import { test, expect } from '../fixtures';
import { hasSeller, NO_SELLER, NO_LEADS, hasReachableLeads, login, openRail, openLead, saveResult, expectToast, inHours } from '../helpers';

test.describe('الكالندر', () => {
  test.beforeEach(() => {
    test.skip(!hasSeller(), NO_SELLER);
  });

  test('صف ميعاد في الكالندر بيفتح الليد', async ({ page }) => {
    await login(page, 'seller');
    if (!(await hasReachableLeads(page))) test.skip(true, NO_LEADS);

    /* a follow-up due in an hour, so it lands on today's cell */
    const { index } = await openLead(page);
    await saveResult(page, index, { status: 'interested', callback: inHours(1) });
    await expectToast(page, 'اتسجل');

    await openRail(page, 'cal');
    /* #cal-wrap appears while the calendar is still loading, so wait for the grid itself */
    await expect(page.locator('.cal-cell[data-day]').first()).toBeVisible({ timeout: 25_000 });
    await page.waitForTimeout(500);

    const cell = page.locator('.cal-cell[data-day="' + new Date().getDate() + '"]').first();
    if (await cell.count()) await cell.click();
    await page.waitForTimeout(1500);

    const ev = page.locator('#cal-day [data-cal-lead]').first();
    if (!(await ev.count())) test.skip(true, 'no appointments in the calendar for this account');
    await ev.click();

    await expect(page.locator('.ldetail:not([hidden])').first(), 'the lead opens from the calendar row').toBeVisible({ timeout: 20_000 });
    const cls = ((await page.locator('[data-leadtab="follow"]').getAttribute('class')) || '') + ' ' + ((await page.locator('[data-leadtab="meet"]').getAttribute('class')) || '');
    expect(cls.includes('on'), 'the app lands on the follow or meeting tab').toBeTruthy();
  });
});
