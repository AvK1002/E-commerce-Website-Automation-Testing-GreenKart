const { test, expect } = require('../../fixtures/testFixtures');

test.describe('Price Validation Module', () => {

    test.beforeEach(async ({ homePage }) => {
        await homePage.open();
    });

    test('TC27 - Verify individual product price', async ({ homePage, data }) => {
        const product = data.cart.singleProduct;
        const displayedPrice = await homePage.getProductUnitPrice(product.name);

        expect(displayedPrice).toBe(product.unitPrice);
    });

    test('TC28 - Verify quantity multiplied by price', async ({ homePage, cartPage, data }) => {
        const product = data.cart.singleProduct;
        const expectedSubtotal = product.unitPrice * product.quantity;

        await homePage.addProductToCart(product.name, product.quantity);
        await homePage.openCartPreview();

        const details = await cartPage.getPreviewItemDetails(product.name);
        expect(details.subtotal).toBe(expectedSubtotal);
    });

    test('TC29 - Verify total for multiple products', async ({ homePage, cartPage, data }) => {
        const products = data.cart.multipleProducts;
        let expectedTotal = 0;

        for (const item of products) {
            await homePage.addProductToCart(item.name, item.quantity);
            expectedTotal += item.unitPrice * item.quantity;
        }

        // Verify header total
        await expect(homePage.cartTotalPrice).toHaveText(String(expectedTotal));

        // Verify checkout table total
        await homePage.openCartPreview();
        await cartPage.proceedToCheckout();
        await expect(cartPage.totalAmountText).toHaveText(String(expectedTotal));
    });

});
