import { test, expect } from '../fixtures';
import { hasSeller, NO_SELLER, NO_LEADS, hasReachableLeads, login, openLead, openLeadByPhone, field, pickResult, saveResult, expectToast, expectOwnLead, leadIdOf, leadDnc } from '../helpers';

test.describe('Do Not Call', () => {
  test.beforeEach(() => {
    test.skip(!hasSeller(), NO_SELLER);
  });

  test('حط Do Not Call على ليد وشيله تاني', async ({ page }) => {
    await login(page, 'seller');
    if (!(await hasReachableLeads(page))) test.skip(true, NO_LEADS);
    let { index, row } = await openLead(page);
    const phone = ((await row.locator('.lphone').first().textContent()) || '').trim();
    expect(phone, 'the row carries a phone number').not.toBe('');
    /* the case restores whatever it finds: only this account's own lead, and its DND state back at the end */
    const leadId = await expectOwnLead(page, index);
    const wasDnc = await leadDnc(page, leadId);

    /* 1) make sure it is on the blocked list */
    if (!(await field(page, index, 'dnc').isChecked())) {
      await saveResult(page, index, { status: 'new', dnc: true });
      await expectToast(page, 'اتسجل');
      ({ index, row } = await openLeadByPhone(page, phone));
    }
    await expect(field(page, index, 'dnc'), 'the lead is blocked before the test').toBeChecked();
    await expect(row.locator('.chip.dnc').first(), 'the row shows the DND chip').toBeVisible();

    /* 2) take it off the blocked list */
    await pickResult(page, index, 'new');
    await field(page, index, 'dnc').uncheck();
    await field(page, index, 'save').click();
    await expectToast(page, 'اتسجل');

    /* 3) it is really off */
    const again = await openLeadByPhone(page, phone);
    await expect(again.row.locator('.chip.dnc'), 'the DND chip is gone from the row').toHaveCount(0);
    await expect(field(page, again.index, 'dnc'), 'the DND box is unchecked').not.toBeChecked();

    /* put the lead back the way the test found it */
    if (wasDnc) {
      await saveResult(page, again.index, { status: 'new', dnc: true });
      await expectToast(page, 'اتسجل');
      const back = await openLeadByPhone(page, phone);
      await expect(field(page, back.index, 'dnc'), 'the lead is blocked again, as it was before the test').toBeChecked();
    }
  });
});
