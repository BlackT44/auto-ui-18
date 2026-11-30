import { test, expect, Page } from '@playwright/test';

test('Verify button is clickable', async ({ page }) => {
  await page.goto('https://test-with-me-app.vercel.app/learning/web-elements/components/auto-complete');
  await selectAutoCompleteOptionByLabel('Autocomplete', 'Wall Street', page);
  await expect(page.getByText('Value: Wall Street was selected!')).toBeVisible();
});

async function selectAutoCompleteOptionByLabel(label: string, option: string, page: Page) {
  let autocompleteInputXpath = `//input[@id='autocomplete-input']`;
  let autocompleteOptionLocator = page.locator(autocompleteInputXpath);
  await autocompleteOptionLocator.click();
  await autocompleteOptionLocator.clear();
  await autocompleteOptionLocator.fill(option);
  let optionXpath = `//div[contains(@class, 'ant-select-item-option') and @title="${option}"]`;
  await page.locator(optionXpath).click();  

}


