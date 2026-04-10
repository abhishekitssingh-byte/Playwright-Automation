class InventoryPage {
  constructor(page) {
    this.page = page;
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartIcon = page.locator('.shopping_cart_link');
  }

  async addFirstTwoProducts() {
    const addButtons = this.page.locator('.inventory_item button');
    await addButtons.nth(0).click();
    await addButtons.nth(1).click();
  }

  async removeFirstProduct() {
    const removeButtons = this.page.locator('button:has-text("Remove")');
    await removeButtons.nth(0).click();
  }

  async goToCart() {
    await this.cartIcon.click();
  }
}

module.exports = { InventoryPage };