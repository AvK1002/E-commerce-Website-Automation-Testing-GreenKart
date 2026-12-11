const { test, expect } = require('../../fixtures/testFixtures');
const { DealsPage } = require('../../pages/DealsPage');

test.describe('Navigation Module (TC16 - TC19)', () => {

    test.beforeEach(async ({ homePage }) => {
        await homePage.open();
    });

    test('TC16 & TC17 - Click Deals link and verify Deals destination', async ({ homePage, data }) => {
        const dealsTab = await homePage.openTopDealsInNewTab();
        const dealsPage = new DealsPage(dealsTab);

        expect(dealsTab.url()).toContain(data.navigation.dealsUrlPart);
        await expect(dealsPage.offersTable).toBeVisible();

        const headers = await dealsPage.getHeaderTexts();
        expect(headers.map(h => h.trim())).toEqual(data.navigation.dealsTableHeaders);
        await dealsTab.close();
    });

    test('TC18 - Return to GreenKart homepage from Deals destination', async ({ page, homePage, data }) => {
        const dealsTab = await homePage.openTopDealsInNewTab();
        await dealsTab.close();

        await page.bringToFront();
        await expect(page).toHaveTitle(data.homepage.expectedTitle);
        await expect(homePage.brandLogo).toBeVisible();
    });

    test('TC19 - Click Flight Booking menu opens Flight Booking application', async ({ homePage, data }) => {
        const flightTab = await homePage.openFlightBookingInNewTab();
        expect(flightTab.url()).toContain(data.navigation.flightBookingUrlPart);
        await flightTab.close();
    });

});
