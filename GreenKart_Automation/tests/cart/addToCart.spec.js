const { test, expect } = require('../../fixtures/testFixtures');

test.describe('Add to Cart Module', () => {

    test.beforeEach(async ({ homePage }) => {
        await homePage.open();
    });

    test('TC08 - Add one product to cart', async ({ homePage, cartPage, data }) => {
        const product = data.cart.singleProduct;

        await homePage.addProductToCart(product.name, 1);
        await expect(homePage.cartItemCount).toHaveText('1');

        await homePage.openCartPreview();
        await expect(cartPage.previewItems).toHaveCount(1);
        const itemNames = await cartPage.getPreviewItemNames();
        expect(itemNames[0]).toContain(product.fullName);
    });

    test('TC11 - Add multiple different products', async ({ homePage, cartPage, data }) => {
        const products = data.cart.multipleProducts;

        for (const item of products) {
            await homePage.addProductToCart(item.name, 1);
        }

        await expect(homePage.cartItemCount).toHaveText(String(products.length));

        await homePage.openCartPreview();
        await expect(cartPage.previewItems).toHaveCount(products.length);
    });

    test('TC12 - Increase quantity of one product', async ({ homePage, cartPage, data }) => {
        const product = data.cart.singleProduct;

        await homePage.addProductToCart(product.name, product.quantity);
        await expect(homePage.cartItemCount).toHaveText('1');

        await homePage.openCartPreview();
        const details = await cartPage.getPreviewItemDetails(product.name);
        expect(details.quantity).toBe(product.quantity);
    });

    test('TC13 - Add multiple quantities of different products', async ({ homePage, cartPage, data }) => {
        const products = data.cart.multipleProducts;
        let expectedGrandTotal = 0;

        for (const item of products) {
            await homePage.addProductToCart(item.name, item.quantity);
            expectedGrandTotal += item.unitPrice * item.quantity;
        }

        await expect(homePage.cartItemCount).toHaveText(String(products.length));
        await expect(homePage.cartTotalPrice).toHaveText(String(expectedGrandTotal));

        await homePage.openCartPreview();
        for (const item of products) {
            const details = await cartPage.getPreviewItemDetails(item.name);
            expect(details.quantity).toBe(item.quantity);
        }
    });

});
