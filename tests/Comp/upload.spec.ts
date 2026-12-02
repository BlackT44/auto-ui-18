import { test, expect, Page } from '@playwright/test';
import path from 'path';

test('Verify upload', async ({ page }) => {
  await page.goto('https://test-with-me-app.vercel.app/learning/web-elements/components/upload');
  await uploadFileByLabel('Upload File', 'data/img/Aatrox_0.jpg', page);
  await expect(page.getByText('Aatrox_0.jpg')).toBeVisible();
});

async function uploadFileByLabel(label: string, filePath: string, page: Page) {
  let absolutePath = path.join(process.cwd(), filePath);
  let uploadXpath = `//label[normalize-space()='${label}']/following::input[@type='file'][1]`;
  await page.locator(uploadXpath).setInputFiles(absolutePath);
}



