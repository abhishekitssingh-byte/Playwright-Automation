const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pageobjects/LoginPage');
const { InventoryPage } = require('../pageobjects/InventoryPage');
const { CartPage } = require('../pageobjects/CartPage');
const { CheckoutPage } = require('../pageobjects/CheckoutPage');

test('Complete checkout flow', async ({ page }) => {

  
  await page.goto('https://www.saucedemo.com/');
  const loginPage = new LoginPage(page);
  await loginPage.login('standard_user', 'secret_sauce');

  
  const inventory = new InventoryPage(page);
  await inventory.addFirstTwoProducts();
  await expect(inventory.cartBadge).toHaveText('2');
  await inventory.removeFirstProduct();
  await expect(inventory.cartBadge).toHaveText('1');
  await inventory.goToCart();

  const cart = new CartPage(page);
  await cart.proceedToCheckout();

  
  const checkout = new CheckoutPage(page);
  await checkout.fillDetails('Test', 'User', '110001');

  await checkout.finishOrder();
  await checkout.verifySuccess();

});
