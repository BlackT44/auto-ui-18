import { test, expect, Page } from '@playwright/test';
import path from 'path';

test('Verify transfer', async ({ page }) => {
  await page.goto('https://test-with-me-app.vercel.app/learning/web-elements/components/drag-n-drop');
  let items = ['Apple', "Banane"];
  await dragNdropItemsByLabel('Drag n Drop', items, 'Source', page);
  await page.waitForTimeout(1000); // Wait for the drag and drop operation to complete

  //let currentSourceItems = await getCurrentItemsOfPanelByLabel('Drag n Drop', 'Source', page);
  //let currentTargetItems = await getCurrentItemsOfPanelByLabel('Drag n Drop', 'Target', page);
  //expect(currentSourceItems).not.toEqual(expect.arrayContaining(items));
  //expect(currentTargetItems).toEqual(expect.arrayContaining(items));

  //items = ['Orange', 'Pineapple'];
  //await dragNdropItemsByLabel('Drag n Drop', items, 'Target', page);
  //currentTargetItems = await getCurrentItemsOfPanelByLabel('Drag n Drop', 'Target', page);
  //currentSourceItems = await getCurrentItemsOfPanelByLabel('Drag n Drop', 'Source', page);
  //expect(currentTargetItems).not.toEqual(expect.arrayContaining(items));
  //expect(currentSourceItems).toEqual(expect.arrayContaining(items));
});

async function dragNdropItemsByLabel(
  label: string,
  items: string[],
  source: 'Source' | 'Target',
  page: Page
) {
  let direction = source == 'Source' ? 'border-teal-500' : 'border-orange-500';
  let dragNDropSourcePanelXpath = `//label[normalize-space()='${label}']/following::div[contains(concat(' ', normalize-space(@class), ' '), ' ant-space-item ')]//div[contains(concat(' ', normalize-space(@class), ' '), ' border-teal-500 ')]`;
  let dragNDropSourcePanelLocator = page.locator(dragNDropSourcePanelXpath);
  let dragNDropTargetPanelXpath = `//label[normalize-space()='${label}']/following::div[contains(concat(' ', normalize-space(@class), ' '), ' ant-space-item ')]//div[contains(concat(' ', normalize-space(@class), ' '), ' border-orange-500 ')]`;
  let dragNDropTargetPanelLocator = page.locator(dragNDropTargetPanelXpath);
  for (let item of items) {
    let itemXpath = `//button[normalize-space()='${item}']`;
    if (source === 'Source') {
      await dragNDropSourcePanelLocator.locator(itemXpath).dragTo(dragNDropTargetPanelLocator);
    } else {  
    await dragNDropSourcePanelLocator.locator(itemXpath).dragTo(dragNDropTargetPanelLocator);
  }
}
}


async function getDragNDropPanelXpath(label: string, panel: 'Source' | 'Target', page: Page) {
  let currentPanel = panel == 'Source' ? 'border-teal-500' : 'border-orange-500';
  let dragNDropSectionSouce = `(//label[normalize-space()='${label}']/following::div[contains(concat(' ', normalize-space(@class), ' '), ' ant-dragDrop-section ')]//*[contains(concat(' ', @class, ' '), ' ant-dragDrop-list-header-title ') and normalize-space()='${currentPanel}')])[1]`;
  let dragNDropSourcePanelLocator = page.locator(dragNDropSourcePanelXpath);
  return await dragNDropSourcePanelLocator.locator('button').allTextContents();
}