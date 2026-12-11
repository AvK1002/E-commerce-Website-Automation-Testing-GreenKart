class HomePage {

    constructor(page) {
        this.page = page;

        // Locators
        this.brandLogo = page.locator('.brand.greenLogo');
        this.searchInput = page.locator('input.search-keyword');
        this.productCards = page.locator('.products .product');
        this.noResultsMessage = page.locator('.no-results h2');
        this.cartIcon = page.locator('.cart-icon');
        this.cartItemCount = page.locator('.cart-info tr:nth-child(1) strong');
        this.cartTotalPrice = page.locator('.cart-info tr:nth-child(2) strong');
        this.topDealsLink = page.locator('a[href="#/offers"]');
        this.flightBookingLink = page.locator('a[href*="dropdownsPractise"]');
    }

    async open() {
        await this.page.goto('#/', { waitUntil: 'domcontentloaded' });
        await this.productCards.first().waitFor({ state: 'visible' });
    }

    async searchProduct(productName) {
        await this.searchInput.fill(productName);
    }

    async clearSearch() {
        await this.searchInput.clear();
        await this.productCards.first().waitFor({ state: 'visible' });
    }

    async getProductCount() {
        return await this.productCards.count();
    }

    async getProductNames() {
        return await this.productCards.locator('h4').allTextContents();
    }

    // Get unit price of a specific product card
    async getProductUnitPrice(productName) {
        const product = this.productCards.filter({ hasText: productName }).first();
        const priceText = await product.locator('p.product-price').textContent();
        return Number(priceText.trim());
    }

    // Add a product with a specific quantity
    async addProductToCart(productName, quantity = 1) {
        const product = this.productCards.filter({ hasText: productName }).first();

        for (let i = 1; i < quantity; i++) {
            await product.locator('a.increment').click();
        }

        await product.getByRole('button', { name: /add to cart/i }).click();
    }

    async openCartPreview() {
        await this.cartIcon.click();
    }

    async openTopDealsInNewTab() {
        const [dealsTab] = await Promise.all([
            this.page.context().waitForEvent('page'),
            this.topDealsLink.click()
        ]);
        await dealsTab.waitForLoadState();
        return dealsTab;
    }

    async openFlightBookingInNewTab() {
        const [flightTab] = await Promise.all([
            this.page.context().waitForEvent('page'),
            this.flightBookingLink.click()
        ]);
        await flightTab.waitForLoadState('domcontentloaded');
        return flightTab;
    }   
}

module.exports = { HomePage };
