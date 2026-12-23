import { test, expect, Page } from '@playwright/test';
import path from 'path';

test('Verify transfer', async ({ page }) => {
  await page.goto('https://test-with-me-app.vercel.app/learning/web-elements/components/transfer');
  let items = ['Apple', 'Banana'];
  await transferItemsByLabel('Transfer', items, 'Source', page);
  let currentSourceItems = await getCurrentItemsOfPanelByLabel('Transfer', 'Source', page);
  let currentTargetItems = await getCurrentItemsOfPanelByLabel('Transfer', 'Target', page);
  expect(currentSourceItems).not.toEqual(expect.arrayContaining(items));
  expect(currentTargetItems).toEqual(expect.arrayContaining(items));

  items = ['Orange', 'Pineapple'];
  await transferItemsByLabel('Transfer', items, 'Target', page);
  currentTargetItems = await getCurrentItemsOfPanelByLabel('Transfer', 'Target', page);
  currentSourceItems = await getCurrentItemsOfPanelByLabel('Transfer', 'Source', page);
  expect(currentTargetItems).not.toEqual(expect.arrayContaining(items));
  expect(currentSourceItems).toEqual(expect.arrayContaining(items));
});

async function transferItemsByLabel(
  label: string,
  items: string[],
  source: 'Source' | 'Target',
  page: Page
) {
  let transferSourcePanelLocator = page.locator(getTransferPanelXpath(label, source));
  for (let item of items) {
    let itemXpath = `xpath=.//li[normalize-space()='${item}']`;
    await transferSourcePanelLocator.locator(itemXpath).click();
  }
  let direction = source === 'Source' ? 'right' : 'left';
  let moveToTargetButtonXpath = `//div[contains(concat(' ', @class, ' '), ' ant-transfer-actions ')]//button[.//span[@aria-label='${direction}']]`;
  await page.locator(moveToTargetButtonXpath).click();
}

async function getCurrentItemsOfPanelByLabel(
  label: string,
  panel: 'Source' | 'Target',
  page: Page
) {
  let transferSourcePanelLocator = page.locator(getTransferPanelXpath(label, panel));
  return await transferSourcePanelLocator.locator('li').allTextContents();
}

function getTransferPanelXpath(label: string, panel: 'Source' | 'Target') {
  let section = `div[contains(concat(' ', normalize-space(@class), ' '), ' ant-transfer-section ') and .//*[contains(concat(' ', normalize-space(@class), ' '), ' ant-transfer-list-header-title ') and normalize-space()='${panel}']]`;
  return `(//label[normalize-space()='${label}']/following::${section} | //${section})[1]`;
}