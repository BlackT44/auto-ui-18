import { test, expect, Page } from '@playwright/test';

test('Verify menu', async ({ page }) => {
  await page.goto('https://test-with-me-app.vercel.app/learning/web-elements/components/tree-select');
  await selectTreeItemByLabel('Tree Select', ['Light', 'Pine'], page);
  await expect(page.getByText('Current value: pine')).toBeVisible();
});

async function selectTreeItemByLabel(label: string, path: string[], page: Page) {
  let treeSelectXpath = `//label[normalize-space()='${label}']//following::div[contains(concat(' ',@class,' '),' ant-tree-select ')][1]`;
  for (let i = 0; i < path.length; i++) {
    if (i != path.length - 1) {
      let treeSwitcherXpath = `//div[@role='treeitem' and normalize-space()='${path[i]}']//span[contains(concat(' ', @class, ' '), ' ant-select-tree-switcher ')]`;
      let treeSwitcherLocator = page.locator(treeSwitcherXpath);
      let classString = await page.locator(treeSwitcherXpath).getAttribute('class');
      let isOpen = `${classString} `.includes('ant-select-tree-switcher_open');
      if (!isOpen) {
        await page.locator(treeSwitcherXpath).click();
      }
    } else {
      let itemXpath = `//div[@role='treeitem' and normalize-space()='${path[i]}']//span[contains(concat(' ', @class, ' '), ' ant-select-tree-node-content-wrapper ')]`;
      await page.locator(itemXpath).click();
    }
  }
}
