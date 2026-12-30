import { test as base } from '@playwright/test';
import { UiManager } from '../ui-manager';
import { LOGIN_URL } from '../ultil/constant-ultils';

type AdminFixture = {
  ui: UiManager;
};

export const adminTest = base.extend<AdminFixture>({
  ui: async ({ page }, use) => {
    const ui = new UiManager(page);
    await page.goto(LOGIN_URL);
    await ui.loginPage.onPage();
    await ui.loginPage.login();
    await ui.dashboardPage.onPage();
    await use(ui);
  },
});
