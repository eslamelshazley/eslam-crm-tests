import { test as base, Page } from '@playwright/test';
import fs from 'fs';
import path from 'path';

/* On every failure keep the picture and the page itself next to the report, so a
   red run can be looked at without re-running it. */
export const test = base.extend<{ _artifacts: void }>({
  _artifacts: [
    async ({ page }, use, testInfo) => {
      await use();
      if (testInfo.status === testInfo.expectedStatus) return;
      const dir = testInfo.outputPath('');
      try { fs.mkdirSync(dir, { recursive: true }); } catch (_) {}
      try { fs.writeFileSync(path.join(dir, 'url.txt'), page.url(), 'utf8'); } catch (_) {}
      try { fs.writeFileSync(path.join(dir, 'page.html'), await page.content(), 'utf8'); } catch (_) {}
      try { await page.screenshot({ path: path.join(dir, 'failure.png'), fullPage: true }); } catch (_) {}
    },
    { auto: true },
  ],
});

export { expect } from '@playwright/test';
export type { Page };
