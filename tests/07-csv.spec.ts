import { test, expect } from '../fixtures';
import fs from 'fs';
import { hasOwner, login, openRail } from '../helpers';

const DANGEROUS = (cell: string): boolean => {
  const c = cell.replace(/^"/, '');
  if (!/^[=+\-@\t\r]/.test(c)) return false;
  return !/^[+-]?\d+(\.\d+)?$/.test(c); // plain numbers are fine
};

test.describe('تصدير CSV', () => {
  test.beforeEach(() => {
    test.skip(!hasOwner(), 'E2E_OWNER_USERNAME and E2E_OWNER_PASSWORD are not set (owner-only screen)');
  });

  test('التصدير بينزل ملف سليم: BOM وهيدر عربي ومفيش خلية تتنفذ كمعادلة', async ({ page }) => {
    await login(page, 'owner');
    await openRail(page, 'data');
    await expect(page.locator('#d-csv')).toBeVisible({ timeout: 25_000 });

    const [download] = await Promise.all([page.waitForEvent('download', { timeout: 60_000 }), page.locator('#d-csv').click()]);
    expect(download.suggestedFilename()).toMatch(/^crm-leads-\d{4}-\d{2}-\d{2}\.csv$/);

    const file = await download.path();
    const buf = fs.readFileSync(file);
    expect([buf[0], buf[1], buf[2]], 'the file starts with a UTF-8 BOM').toEqual([0xef, 0xbb, 0xbf]);

    const text = buf.toString('utf8').replace(/^\uFEFF/, '');
    const lines = text.split('\r\n').filter((l) => l.length);
    expect(lines.length, 'header plus at least one lead').toBeGreaterThan(1);
    expect(lines[0]).toContain('العميل');
    expect(lines[0]).toContain('التليفون');

    const offenders: string[] = [];
    for (const line of lines.slice(1)) {
      for (const cell of line.split(',')) if (DANGEROUS(cell)) offenders.push(cell.slice(0, 40));
    }
    expect(offenders, 'no cell starts with a formula character unless it is a plain number').toEqual([]);
  });
});
