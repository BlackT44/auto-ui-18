import { expect, Page } from '@playwright/test';
import { NewProductPage } from './new-product-page';

export class EditProductPage extends NewProductPage {
    constructor(page: Page) {
        super(page);
    }

    async onEditPage(productName: string) {
        await expect(this.page.getByText(`Editing ${productName}`, { exact: true })).toBeVisible();
    }
}
