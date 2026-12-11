# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cart\removeFromCart.spec.js >> Remove & Empty Cart Module >> TC15 - Remove one product while other products remain
- Location: GreenKart_Automation\tests\cart\removeFromCart.spec.js:32:5

# Error details

```
Error: page.goto: Protocol error (Page.navigate): Cannot navigate to invalid URL
Call log:
  - navigating to "#/", waiting until "load"

```

# Test source

```ts
  1  | class HomePage {
  2  | 
  3  |     constructor(page) {
  4  |         this.page = page;
  5  | 
  6  |         // Locators
  7  |         this.brandLogo = page.locator('.brand.greenLogo');
  8  |         this.searchInput = page.locator('input.search-keyword');
  9  |         this.productCards = page.locator('.products .product');
  10 |         this.noResultsMessage = page.locator('.no-results h2');
  11 |         this.cartIcon = page.locator('.cart-icon');
  12 |         this.cartItemCount = page.locator('.cart-info tr:nth-child(1) strong');
  13 |         this.cartTotalPrice = page.locator('.cart-info tr:nth-child(2) strong');
  14 |     }
  15 | 
  16 |     async open() {
> 17 |         await this.page.goto('#/');
     |                         ^ Error: page.goto: Protocol error (Page.navigate): Cannot navigate to invalid URL
  18 |         await this.productCards.first().waitFor({ state: 'visible' });
  19 |     }
  20 | 
  21 |     async searchProduct(productName) {
  22 |         await this.searchInput.fill(productName);
  23 |     }
  24 | 
  25 |     async clearSearch() {
  26 |         await this.searchInput.clear();
  27 |         await this.productCards.first().waitFor({ state: 'visible' });
  28 |     }
  29 | 
  30 |     async getProductCount() {
  31 |         return await this.productCards.count();
  32 |     }
  33 | 
  34 |     async getProductNames() {
  35 |         return await this.productCards.locator('h4').allTextContents();
  36 |     }
  37 | 
  38 |     // Get unit price of a specific product card
  39 |     async getProductUnitPrice(productName) {
  40 |         const product = this.productCards.filter({ hasText: productName }).first();
  41 |         const priceText = await product.locator('p.product-price').textContent();
  42 |         return Number(priceText.trim());
  43 |     }
  44 | 
  45 |     // Add a product with a specific quantity
  46 |     async addProductToCart(productName, quantity = 1) {
  47 |         const product = this.productCards.filter({ hasText: productName }).first();
  48 | 
  49 |         for (let i = 1; i < quantity; i++) {
  50 |             await product.locator('a.increment').click();
  51 |         }
  52 | 
  53 |         await product.getByRole('button', { name: /add to cart/i }).click();
  54 |     }
  55 | 
  56 |     async openCartPreview() {
  57 |         await this.cartIcon.click();
  58 |     }
  59 | }
  60 | 
  61 | module.exports = { HomePage };
  62 | 
```