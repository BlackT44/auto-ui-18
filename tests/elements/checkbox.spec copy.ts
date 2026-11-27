import { test, expect, type Page } from '@playwright/test';

test('Verify button is clickable', async ({ page }) => {
  await page.goto('https://test-with-me-app.vercel.app/learning/web-elements/elements/checkbox');
  await selectCheckboxByLabel('Apple','check', page);
  await expect(page.getByText('Selected values: Apple')).toBeVisible(); 
});

async function selectCheckboxByLabel(label: string, action: 'check' | 'uncheck', page: Page) {
  let xpath = `//label[.//input[@type='checkbox' and normalize-space()='${label}']`;
  let checkboxLocator = page.locator(xpath);
  let classes = await checkboxLocator.getAttribute('class');
  let isChecked = ` ${classes} `.includes(' ant-checkbox-wrapper-checked ');
  if ((isChecked == true && action =='uncheck') || (isChecked == false && action == 'check')) {
     await checkboxLocator.click();
  }
  
}

