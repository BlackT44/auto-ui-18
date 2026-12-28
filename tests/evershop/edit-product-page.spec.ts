
import { expect, test } from '@playwright/test';
import { DashboardPage } from '../../src/pages/dashboard-page';
import { EditProductPage } from '../../src/pages/edit-product-page';
import { LoginPage } from '../../src/pages/login-page';
import { NewProductPage } from '../../src/pages/new-product-page';
import { ProductsPage } from '../../src/pages/products-page';
import { LOGIN_URL } from '../../src/pages/ultil/constant-ultils';

let dashboardPage: DashboardPage;
let editProductPage: EditProductPage;
let loginPage: LoginPage;
let newProductPage: NewProductPage;
let productsPage: ProductsPage;

test.beforeEach('Log in to the admin dashboard', async ({ }) => {
  dashboardPage = new DashboardPage(page);
  editProductPage = new EditProductPage(page);
  loginPage = new LoginPage(page);
  newProductPage = new NewProductPage(page);
  productsPage = new ProductsPage(page);

  await page.goto(LOGIN_URL);
  await loginPage.onPage();
  await loginPage.login();
  await dashboardPage.onPage();
});

test('Verify product details and delete the created product', async () => {
 
  const random = new Date().getTime();
  const productName = `Giay Bitis - ${random}`;
  let sku = `SKU-${random}`;
  createProductBody.name = productName;
  createProductBody.sku = sku;
  createProductBody.urlKey = urlKey;
  await newProductPage.createProductByApi(createProductBody);

  await newProductPage.inputTextByLabel('Name', productName);
  await newProductPage.inputTextByLabel('SKU', `SKU-${random}`);
  await newProductPage.inputTextByLabel('Price', '200');
  await newProductPage.inputTextByLabel('Weight', '0.1');
  await newProductPage.inputTextByLabel('Quantity', '100');
  await newProductPage.inputTextByLabel('Url key', `giay-bitis-${random}`);
  await newProductPage.inputTextByLabel('Meta title', 'Meta title');
  await newProductPage.inputTextByLabel('Meta keywords', 'Meta keywords');
  await newProductPage.inputTextByLabel('Meta description', 'Meta description');
  await newProductPage.selectRadioOptionByLabel('Status', 'Disabled');
  await newProductPage.selectRadioOptionByLabel('Visibility', 'Not visible');
  await newProductPage.selectRadioOptionByLabel('Manage stock?', 'No');
  await newProductPage.selectRadioOptionByLabel('Stock availability', 'No');
  await newProductPage.selectDropdownOptionByLabel('Tax class', 'Taxable Goods');
  await newProductPage.selectDropdownOptionByLabel('Attribute group', 'Default');
  await newProductPage.selectDropdownOptionByLabel('Color', 'Black');
  await newProductPage.selectDropdownOptionByLabel('Size', 'XL');
  await newProductPage.selectCategoryByLabel('Men');
  await newProductPage.uploadFileByLabel('Media', 'data/imgs/bitis.webp');
  await newProductPage.clickButtonByLabel('Save');
  await newProductPage.verifyNotificationMessage('Product saved successfully!');
  await newProductPage.selectMenuByLabel('Products');
  await productsPage.onPage();
  await productsPage.searchProductByKeyword(random.toString());
  await productsPage.viewProductByName(productName);
  expect(await editProductPage.getInputValueByLabel('Name')).toEqual(productName);
    expect(await editProductPage.getInputValueByLabel('SKU')).toEqual(`SKU-${random}`);
    expect(await editProductPage.getInputValueByLabel('Price')).toEqual('200');
    expect(await editProductPage.getInputValueByLabel('Weight')).toEqual('0.1');
    expect(await editProductPage.getInputValueByLabel('Quantity')).toEqual('100');
    expect(await editProductPage.getInputValueByLabel('Url key')).toEqual(`giay-bitis-${random}`);
    expect(await editProductPage.getInputValueByLabel('Meta title')).toEqual('Meta title');
    expect(await editProductPage.getInputValueByLabel('Meta keywords')).toEqual('Meta keywords');
    expect(await editProductPage.getInputValueByLabel('Meta description')).toEqual('Meta description');
  
  await editProductPage.deleteProductByApi();

});