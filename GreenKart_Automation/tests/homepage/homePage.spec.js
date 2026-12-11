const { test, expect } = require('../../fixtures/testFixtures');

test.describe('Homepage Module (TC01 - TC02)', () => {
    test.beforeEach(async ({ homePage }) => {
        await homePage.open();
    });

    test('TC01 - Verify GreenKart homepage loads', async ({ page, homePage, data }) => {
        await expect(page).toHaveTitle(data.homepage.expectedTitle);
        await expect(homePage.brandLogo).toBeVisible();
        await expect(homePage.searchInput).toBeVisible();
        await expect(homePage.cartIcon).toBeVisible();
    });

    test('TC02 - Verify product list is displayed', async ({ homePage, data }) => {
        await expect(homePage.productCards).toHaveCount(data.homepage.defaultProductCount);
        const productNames = await homePage.getProductNames();
        expect(productNames.length).toBe(data.homepage.defaultProductCount);
    });
});
