const { test, expect } = require('../../fixtures/testFixtures');

test.describe('Remove & Empty Cart Module', () => {

    test.beforeEach(async ({ homePage }) => {
        await homePage.open();
    });

    test('TC09 & TC10 - Remove an added product and verify removal behavior', async ({ homePage, cartPage, data }) => {
        const product = data.cart.singleProduct;

        await homePage.addProductToCart(product.name, 1);
        await homePage.openCartPreview();
        await expect(cartPage.previewItems).toHaveCount(1);

        await cartPage.removeProductFromPreview(product.name);

        // GreenKart removes the item immediately without a separate confirmation banner
        await expect(cartPage.previewItems).toHaveCount(0);
        await expect(cartPage.emptyCartText).toHaveText(data.cart.emptyCartMessage);
        await expect(homePage.cartItemCount).toHaveText('0');
    });

    test('TC14 - Open an empty cart', async ({ homePage, cartPage, data }) => {
        await homePage.openCartPreview();

        await expect(cartPage.cartPreview).toBeVisible();
        await expect(cartPage.emptyCartText).toHaveText(data.cart.emptyCartMessage);
        await expect(cartPage.proceedToCheckoutBtn).toHaveClass(/disabled/);
    });

    test('TC15 - Remove one product while other products remain', async ({ homePage, cartPage, data }) => {
        const [firstProduct, secondProduct] = data.cart.multipleProducts;

        await homePage.addProductToCart(firstProduct.name, 1);
        await homePage.addProductToCart(secondProduct.name, 1);

        await homePage.openCartPreview();
        await expect(cartPage.previewItems).toHaveCount(2);

        await cartPage.removeProductFromPreview(firstProduct.name);

        await expect(cartPage.previewItems).toHaveCount(1);
        const remainingNames = await cartPage.getPreviewItemNames();
        expect(remainingNames[0]).toContain(secondProduct.fullName);
    });
});
