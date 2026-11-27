import { test, expect, type Page } from '@playwright/test';

test('Verify button is clickable', async ({ page }) => {
  await page.goto('https://test-with-me-app.vercel.app/learning/web-elements/elements/button');
  await clickButtonByLabel('Div Button', page);
  await expect(page.getByText('Button Div button was clicked!')).toBeVisible();
});

async function clickButtonByLabel(label: string, page: Page) {
  const divButtonXpath = `//div[@role='button' and normalize-space(text())='${label}']`;
  const inputXpath = `//input[@type='button' and @value='${label}']`;
  const buttonXpath = `//button[normalize-space(text())='${label}']`;
  const xpath = `${divButtonXpath} | ${inputXpath} | ${buttonXpath}`;
  await page.locator(xpath).click();
}
