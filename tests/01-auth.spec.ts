import { test, expect } from '../fixtures';
import { hasSeller, NO_SELLER, login, logout, openRail } from '../helpers';

test.describe('دخول وخروج', () => {
  test.beforeEach(() => {
    test.skip(!hasSeller(), NO_SELLER);
  });

  test('السيلز بيدخل ويشوف شغله وبعدين يخرج', async ({ page }) => {
    await login(page, 'seller');
    await expect(page.locator('.rail')).toBeVisible();
    await expect(page.locator('#login')).toBeHidden();
    await logout(page);
    await expect(page.locator('#seller')).toBeHidden();
    await expect(page.locator('#login-form')).toBeVisible();
  });

  test('الخروج بيمسح شاشات ومسودات وستاش التابات بتاعة اللي كان داخل', async ({ page }) => {
    await login(page, 'seller');

    /* a screen + a tab stash: switching tabs stores crmtab:<user id> */
    await openRail(page, 'leads');
    await page.waitForTimeout(1200);
    const before = await page.evaluate(() => Object.keys(localStorage).filter((k) => k.indexOf('crm') === 0));
    expect(before.some((k) => k.indexOf('crmtab:') === 0), 'the tab stash key exists before logout').toBeTruthy();

    /* a half-typed draft, when the account has a future-interest lead to type on */
    let draftTyped = false;
    const edit = page.locator('[data-lt-edit]').first();
    if (await edit.count()) {
      await edit.click();
      const note = page.locator('textarea[id^="lt-note-"]').first();
      if (await note.count()) {
        await note.fill('مسودة اختبار — لازم تتمسح مع الخروج');
        await page.waitForTimeout(400);
        draftTyped = await page.evaluate(() => !!localStorage.getItem('crm_drafts'));
      }
    }
    test.info().annotations.push({ type: 'draft', description: draftTyped ? 'draft created and checked' : 'no future-interest lead on this account, draft check skipped' });

    await logout(page);

    const after = await page.evaluate(() => Object.keys(localStorage).filter((k) => k.indexOf('crm') === 0));
    expect(after.filter((k) => k.indexOf('crmtab:') === 0), 'tab stash keys are gone').toHaveLength(0);
    expect(after.filter((k) => k.indexOf('crm_roi:') === 0), 'roi keys are gone').toHaveLength(0);
    expect(await page.evaluate(() => localStorage.getItem('crm_drafts')), 'drafts are gone').toBeNull();
    const allowed = ['crm_build', 'crm_lang', 'crm_theme'];
    expect(after.filter((k) => allowed.indexOf(k) === -1), 'nothing but the device preferences is left').toEqual([]);
    expect(await page.evaluate(() => (document.getElementById('seller') || { innerHTML: '' }).innerHTML.length), 'the seller screen is empty').toBe(0);
    expect(await page.evaluate(() => (document.getElementById('owner') || { innerHTML: '' }).innerHTML.length), 'the owner screen is empty').toBe(0);
    await expect(page.locator('#login-form')).toBeVisible();

    /* and a reload does not bring anything back */
    await page.reload();
    await expect(page.locator('#login-form')).toBeVisible();
    expect(await page.evaluate(() => localStorage.getItem('crm_drafts'))).toBeNull();
  });
});
