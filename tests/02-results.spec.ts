import { test, expect } from '../fixtures';
import { hasSeller, NO_SELLER, NO_LEADS, hasReachableLeads, login, openLead, pickResult, expectFieldSet, expectMeetboxFollowsMeeting, field, clickSave, saveResult, expectToast } from '../helpers';
import { APPROVED_RESULTS, RESULT_FIELDS } from '../expectations';

/* The approved result states. Each case is three lines on top of the helpers; the
   field sets themselves live in expectations.ts, not here. */
test.describe('النتايج المعتمدة', () => {
  test.beforeEach(() => {
    test.skip(!hasSeller(), NO_SELLER);
  });

  for (const code of APPROVED_RESULTS) {
    const c = RESULT_FIELDS[code];
    test('نتيجة ' + c.label + ' (' + code + ') بتفتح بوكساتها هي بس', async ({ page }) => {
      await login(page, 'seller');
      if (!(await hasReachableLeads(page))) test.skip(true, NO_LEADS);
      const { index } = await openLead(page);
      await pickResult(page, index, code);
      await expectFieldSet(page, index, code);
      await expectMeetboxFollowsMeeting(page, index, code);
    });
  }

  /* the rest of the status list, so a new status cannot quietly show the wrong boxes */
  for (const code of Object.keys(RESULT_FIELDS).filter((k) => APPROVED_RESULTS.indexOf(k) === -1)) {
    const c = RESULT_FIELDS[code];
    test('نتيجة ' + c.label + ' (' + code + ') مطابقة كمان', async ({ page }) => {
      await login(page, 'seller');
      if (!(await hasReachableLeads(page))) test.skip(true, NO_LEADS);
      const { index } = await openLead(page);
      await pickResult(page, index, code);
      await expectFieldSet(page, index, code);
    });
  }

  test('فولو من غير معاد مكالمة مايتحفظش', async ({ page }) => {
    await login(page, 'seller');
    if (!(await hasReachableLeads(page))) test.skip(true, NO_LEADS);
    const { panel, index } = await openLead(page);
    await pickResult(page, index, 'interested');
    await field(page, index, 'f-callback').fill('');
    await clickSave(page, index);
    await expectToast(page, 'حدد معاد المكالمة الجاية الأول');
    await expect(panel, 'the panel stays open, nothing was saved').toBeVisible();
  });

  test('ميتنج من غير معاد اجتماع مايتحفظش', async ({ page }) => {
    await login(page, 'seller');
    if (!(await hasReachableLeads(page))) test.skip(true, NO_LEADS);
    const { panel, index } = await openLead(page);
    await pickResult(page, index, 'meeting_set');
    await field(page, index, 'f-mtg').fill('');
    await clickSave(page, index);
    await expectToast(page, 'حدد معاد الاجتماع الأول');
    await expect(panel, 'the panel stays open, nothing was saved').toBeVisible();
  });

  test('حفظ نتيجة عادية بيتم وبيرجّع توست اتسجل', async ({ page }) => {
    await login(page, 'seller');
    if (!(await hasReachableLeads(page))) test.skip(true, NO_LEADS);
    const { index } = await openLead(page);
    await saveResult(page, index, { status: 'new', note: 'اختبار آلي — نتيجة جديدة' });
    await expectToast(page, 'اتسجل');
    await expect(page.locator('.ldetail:not([hidden])')).toHaveCount(0);
  });
});
