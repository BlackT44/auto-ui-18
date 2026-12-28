import { expect, Page } from '@playwright/test';
import { NewProductPage } from './new-product-page';

export class EditProductPage extends NewProductPage {
    constructor(page: Page) {
        super(page);
    }

    async onEditPage(productName: string) {
        await expect(this.page.getByText(`Editing ${productName}`, { exact: true })).toBeVisible();
    }

    async getProductId(){
        let url = this.page.url();
        let urlPieces = url.split('/');
        return urlPieces[urlPieces.lenght-1];
        
    }

    async deleteProductByApi(){
        let productId = await editProductPage.getProductId();
let cookies = await page.context().cookies;
let asid = cookies.find(obj=> obj.name == 'asid');
let sid = cookies.find(obj=> obj.name == 'sid')
let requestCookie = `asid=${asid?.value};sid=${sid?.value}`;
let req = await request.newContext();
await req.delete(`${BASE_URL}/api/products/${productID}`), {
  header:{
    'cookies': requestCookie, 
    'Content-Type': application/json'

  }, 
  data: requestBody
  });
}
}
