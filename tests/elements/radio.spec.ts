import { test, expect, type Page } from '@playwright/test';

test('Verify button is clickable', async ({ page }) => {
  await page.goto('https://test-with-me-app.vercel.app/learning/web-elements/elements/radio');
  await selectRadioOptionByLabel('Defautlt Radio Group', 'Orange', page);
  await expect(page.getByText('Selected value: Orange').first()).toBeVisible();
  await selectRadioOptionByLabel('Button Style Radio Group', 'Apple', page);
  await expect(page.getByText('Selected value: Apple')).toBeVisible();
  await selectRadioOptionByLabel('Outline button Radio Group', 'Pear', page);
  await expect(page.getByText('Selected value: Pear')).toBeVisible();
});

async function selectRadioOptionByLabel(label: string, option: string, page: Page) {
  let xpath =`//label[normalize-space()='${label}']` ;
  await page.locator(xpath).click();
  
}