import { test, expect } from '../fixtures';
import { gotoLogin } from '../helpers';

/* No account needed: these two only prove the site is reachable and the login screen works. */
test.describe('الدخول — الصفحة نفسها', () => {
  test('صفحة الدخول بتفتح وباين فيها اسم المستخدم والباسورد', async ({ page }) => {
    await gotoLogin(page);
    await expect(page.locator('#login-form')).toBeVisible();
    await expect(page.locator('#username')).toBeVisible();
    await expect(page.locator('#password')).toBeVisible();
    await expect(page.locator('#login-form button[type=submit]')).toBeVisible();
  });

  test('باسورد غلط بيترفض والرسالة بتظهر', async ({ page }) => {
    await gotoLogin(page);
    await page.fill('#username', 'qa_no_such_user_' + Date.now());
    await page.fill('#password', 'wrong-password-123');
    await expect(page.locator('#username')).not.toHaveValue('');
    await page.click('#login-form button[type=submit]');
    const msg = page.locator('#login-msg');
    await expect(msg).toBeVisible({ timeout: 30_000 });
    await expect(msg).toContainText('غلط');
    await expect(page.locator('#login-form')).toBeVisible();
  });
});
