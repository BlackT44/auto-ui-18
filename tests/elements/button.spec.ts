import { test, expect, type Page } from '@playwright/test';

test('Verify button is clickable', async ({ page }) => {
  await page.goto('https://test-with-me-app.vercel.app/learning/web-elements/elements/button');
  await clickButtonByLabel('Div Button', page);
  await expect(page.getByText('Button Div button was clicked!')).toBeVisible();
});

export async function clickButtonByLabel(label: string, page: Page) {
  let divButtonXpath = `//div[@role='button' and normalize-space(text())='${label}']`;
  let inputXpath = `//input[@type='button' and @value='${label}']`;
  let buttonXpath = `//button[normalize-space()='${label}']`;
  let xpath = `${divButtonXpath} | ${inputXpath} | ${buttonXpath}`;
  await page.locator(xpath).click();
}

export async function clickButtonByLabel2(label: string, page: Page) {
  let buttonXpath = `//button[normalize-space()='${label}']`;
  await page.locator(buttonXpath).click();
}
