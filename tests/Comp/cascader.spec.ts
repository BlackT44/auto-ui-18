import { test, expect, type Page } from '@playwright/test';

test('Verify cascader ', async ({ page }) => {
  await page.goto('https://test-with-me-app.vercel.app/learning/web-elements/components/cascader');
  await selectCascaderItemByLabel('Cascader', ['Test', 'With', 'Me'], page);
  await expect(page.getByText('Current value: Test, With, Me')).toBeVisible();
 
 
});

async function selectCascaderItemByLabel(label: string, items: string[], page: Page) {
  let CascaderXpath = `(//label[normalize-space()='${label}']//following::div[contains(concat(' ',@class,' '),' ant-cascader ')])[1]`;
  await page.locator(CascaderXpath).click();
  for (let i = 0; i < items.length; i++) {
    let itemsXpath = `//ul[${i+1}]//li[@role='menuitemcheckbox' and normalize-space(.)='${items[i]}']`;
    await page.locator(itemsXpath).click();
  }
}


test('Verify cascader multiple values', async ({ page }) => {
  await page.goto('https://test-with-me-app.vercel.app/learning/web-elements/components/cascader');
  await selectCascaderItemsByLabel('Cascader multiple values', ['Bamboo', 'Little'], ['Toy Fish', 'Toy Bird'], page);
  await expect(page.getByText('Current value: bamboo, little, fishbamboo, little, bird')).toBeVisible();
  await selectCascaderItemsByLabel('Cascader multiple values', ['Bamboo'], ['Little'], page);
  await expect(page.getByText('Current value: bamboo')).toBeVisible();
});

async function selectCascaderItemsByLabel(label: string, paths: string[], items: string[], page: Page) {
  let CascaderXpath = `(//label[normalize-space()='${label}']//following::div[contains(concat(' ',@class,' '),' ant-cascader ')])[1]`;
  let cascaderLocator = page.locator(CascaderXpath);
  await cascaderLocator.click();
  for ( let i = 0; i < paths.length; i++) {
    let itemsXpath = `//ul[${i+1}]//li[@role='menuitemcheckbox' and normalize-space(.)='${paths[i]}']`;
    await page.locator(itemsXpath).click();
  }
  for ( let i = 0; i < items.length; i++) {
    let itemsXpath = `//ul[${paths.length + 1}]//li[@role='menuitemcheckbox' and normalize-space()='${items[i]}']`;
    let itemLocator = page.locator(itemsXpath);
    await itemLocator.locator('.ant-cascader-checkbox').click();
  }
    await cascaderLocator.click();
  }
