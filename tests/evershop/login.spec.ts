import { test, expect } from '@playwright/test';
import { LoginPage } from '../../src/pages/login-page';

test('Verify login', async ({ page }) => {
  let loginPage = new LoginPage(page);
  await page.goto('http://localhost:3000/admin/login');
  //1. validate the page displayed
  await expect(page.locator('.admin-login-form')).toBeVisible();
  //2. input email
  await loginPage.inputTextByLabel('Email', 'test@gmail.com');
  //3. input password
  await loginPage.inputTextByLabel('Password', '1234567890');
  //4. click login button
  await loginPage.clickButtonByLabel('SIGN IN');
  //5. validate the page displayed
  await expect(page.getByText('Sale Statistics')).toBeVisible();
});

