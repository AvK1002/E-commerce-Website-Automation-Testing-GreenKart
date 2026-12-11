class CartPage {

    constructor(page) {
        this.page = page;

        // Cart Preview Dropdown Locators
        this.cartPreview = page.locator('.cart-preview.active');
        this.previewItems = this.cartPreview.locator('ul.cart-items li.cart-item');
        this.emptyCartText = this.cartPreview.locator('.empty-cart h2');
        this.proceedToCheckoutBtn = this.cartPreview.getByRole('button', {
            name: /proceed to checkout/i
        });

        // Checkout Table Locators (#/cart)
        this.checkoutRows = page.locator('#productCartTables tbody tr');
        this.totalAmountText = page.locator('.totAmt');
    }

    // Remove a specific item from the open cart preview
    async removeProductFromPreview(productName) {
        const item = this.previewItems.filter({ hasText: productName }).first();
        await item.locator('a.product-remove').click();
    }

    // Get all product names currently inside the cart preview
    async getPreviewItemNames() {
        return await this.previewItems.locator('p.product-name').allTextContents();
    }

    // Get quantity and subtotal for a product in the cart preview
    async getPreviewItemDetails(productName) {
        const item = this.previewItems.filter({ hasText: productName }).first();
        const qtyText = await item.locator('p.quantity').textContent();
        const amountText = await item.locator('p.amount').textContent();

        return {
            quantity: Number(qtyText.replace(/[^0-9]/g, '')),
            subtotal: Number(amountText.trim())
        };
    }

    // Navigate to full checkout cart page
    async proceedToCheckout() {
        await this.proceedToCheckoutBtn.click();
        await this.checkoutRows.first().waitFor({ state: 'visible' });
    }
}

module.exports = { CartPage };
