const { test, expect } = require('../../fixtures/testFixtures');

test.describe('Search Module (TC03 - TC07)', () => {
    test.beforeEach(async ({ homePage }) => {
        await homePage.open();
    });

    test('TC03 - Search for an available vegetable', async ({ homePage, data }) => {
        await homePage.searchProduct(data.search.existingProduct);

        await expect(homePage.productCards).toHaveCount(data.expected.minimumProductCount);
        const productNames = await homePage.getProductNames();
        expect(productNames.join(' ').toLowerCase()).toContain(
            data.search.existingProduct.toLowerCase()
        );
    });

    test('TC04 - Search for a vegetable not in the product list', async ({ homePage, data }) => {
        await homePage.searchProduct(data.search.nonExistingProduct);

        await expect(homePage.noResultsMessage).toHaveText(data.search.noResultsText);
        await expect(homePage.productCards).toHaveCount(data.expected.noProductCount);
    });

    test('TC05 - Search using random text', async ({ homePage, data }) => {
        await homePage.searchProduct(data.search.randomText);

        await expect(homePage.noResultsMessage).toHaveText(data.search.noResultsText);
        await expect(homePage.productCards).toHaveCount(data.expected.noProductCount);
    });

    test('TC06 - Clear the search field restores full product list', async ({ homePage, data }) => {
        await homePage.searchProduct(data.search.existingProduct);
        await expect(homePage.productCards).toHaveCount(data.expected.minimumProductCount);

        await homePage.clearSearch();
        await expect(homePage.productCards).toHaveCount(data.homepage.defaultProductCount);
    });

    test('TC07 - Search with empty input displays default product list', async ({ homePage, data }) => {
        await homePage.searchProduct('');
        await expect(homePage.productCards).toHaveCount(data.homepage.defaultProductCount);
    });
});
