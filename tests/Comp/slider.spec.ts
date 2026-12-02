import { test, expect, Page } from '@playwright/test';

test('Verify slider', async ({ page }) => {
  await page.goto('https://test-with-me-app.vercel.app/learning/web-elements/components/slider');
  await selectSliderValueByLabel('Volume', 50, page);
  await expect(page.getByText('Current Value: 50')).toBeVisible();

});

async function selectSliderValueByLabel(label: string, input: number, page: Page) {
  let sliderxpath =`//label[normalize-space()='${label}']//following::div[contains(concat(' ', normalize-space(@class), ' '), ' ant-slider-rail ')][1]`;
  let sliderLocator = page.locator(sliderxpath);
  let boundingBox = await sliderLocator.boundingBox();
  let x = boundingBox?.x ?? 0;
  let y = boundingBox?.y ?? 0;
  let width = boundingBox?.width ?? 0;
  let height = boundingBox?.height ?? 0;
  let beclickedX = x + width /100 * input;
  let beclickedY = y + height / 2;
  await page.mouse.click(beclickedX, beclickedY);
}


