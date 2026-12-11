const { test: base, expect } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');

const { CartPage } = require('../pages/CartPage');
const { DealsPage } = require('../pages/DealsPage');
const { FlightBookingPage } = require('../pages/FlightBookingPage');
const { captureFailureScreenshot } = require('../utils/screenshot');
const testData = require('../test-data/testData.json');

const test = base.extend({
    homePage: async ({ page }, use) => {
        await use(new HomePage(page));
    },
    cartPage: async ({ page }, use) => {
        await use(new CartPage(page));
    },
    dealsPage: async ({ page }, use) => {
        await use(new DealsPage(page));
    },
    flightBookingPage: async ({ page }, use) => {
        await use(new FlightBookingPage(page));
    },
    data: async ({}, use) => {
        await use(testData);
    }
});

test.afterEach(async ({ page }, testInfo) => {
    await captureFailureScreenshot(page, testInfo);
});

module.exports = { test, expect };
