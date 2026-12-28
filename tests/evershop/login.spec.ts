import { expect } from '@playwright/test';
import { CommonPage } from '../../src/pages/login-page';
import { LOGIN_URL } from '../../src/pages/ultil/constant-ultils';

export class LoginPage extends CommonPage {
  constructor(page: Page) {
    super(page);
  }

  async onPage() {
await expect(this.page.locator('.admin-login-form')).toBeVisible(); 
}

async login() {

await this.inputTextByLabel('Email', ADMIN_USERNAME);
await this.inputTextByLabel('Password', ADMIN_PASSWORD);
await this.clickButtonByLabel('SIGN IN');

}

}