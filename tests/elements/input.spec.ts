import { test, expect, Page } from '@playwright/test';

test('Verify input', async ({ page }) => {
  await page.goto('https://test-with-me-app.vercel.app/learning/web-elements/elements/input');
  await inputTextByLabel('Normal Input', 'Normal Value', page);
  await expect(page.getByText('Value: Normal Value')).toBeVisible();
});

async function inputTextByLabel(label: string, input: string, page: Page) {
   let xpath = `//label[normalize-space()='${label}']/following::*[self::input or self::textarea][1]`;
   let inputLocator = page.locator(xpath);

   await inputLocator.click();
   await inputLocator.clear();
   await inputLocator.fill(input);
}

test ('verify OTP', async({ page }) => {
  await page.goto('https://test-with-me-app.vercel.app/learning/web-elements/elements/input');
  await inputOtpByLabel('', ['1', '2', '3', '4', '5', '6'], page);
  await expect(page.getByText('Value: 123456')).toBeVisible();

})

async function inputOtpByLabel(label: string, inputs: string[], page: Page) {
  for (let i = 0; i < inputs.length; i++) {
    const xpath = `//label[normalize-space()='${label}']/following::input[${i + 1}]`;
    const inputLocator = page.locator(xpath);

    await inputLocator.click();
    await inputLocator.clear();
    await inputLocator.fill(inputs[i]);
  }
}