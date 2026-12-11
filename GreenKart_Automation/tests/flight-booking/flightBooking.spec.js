const { test, expect } = require('../../fixtures/testFixtures');
const { FlightBookingPage } = require('../../pages/FlightBookingPage');

test.describe('Flight Booking Module (TC20 - TC26)', () => {
    test.describe.configure({ timeout: 60000 });

    let flightTab;
    let flightPage;

    test.beforeEach(async ({ homePage }) => {
        await homePage.open();
        flightTab = await homePage.openFlightBookingInNewTab();
        flightPage = new FlightBookingPage(flightTab);
        await flightPage.originInput.waitFor({ state: 'visible' });
    });

    test.afterEach(async () => {
        if (flightTab && !flightTab.isClosed()) {
            await flightTab.close();
        }
    });

    test('TC20 - Verify flight booking homepage form is displayed', async () => {
        await expect(flightPage.originInput).toBeVisible();
        await expect(flightPage.destinationInput).toBeVisible();
        await expect(flightPage.searchFlightsBtn).toBeVisible();
    });

    test('TC21 - Select departure city', async ({ data }) => {
        await flightPage.selectDepartureCity(data.flightBooking.departureCityCode);
        await expect(flightPage.originInput).toHaveValue(data.flightBooking.departureCityName);
    });

    test('TC22 - Select destination city', async ({ data }) => {
        await flightPage.selectDepartureCity(data.flightBooking.departureCityCode);
        await flightPage.selectDestinationCity(data.flightBooking.destinationCityCode);
        await expect(flightPage.destinationInput).toHaveValue(data.flightBooking.destinationCityName);
    });

    test('TC23 - Select journey type', async ({ data }) => {
        await flightPage.selectJourneyType(data.flightBooking.journeyType);
        await expect(flightPage.roundTripRadio).toBeChecked();
    });

    test('TC24 - Enter departure date', async () => {
        await flightPage.selectFirstAvailableDepartDate();
        await expect(flightPage.departDateInput).not.toHaveValue('');
    });

    test('TC25 - Submit flight search with valid details', async ({ data }) => {
        await flightPage.selectJourneyType(data.flightBooking.journeyType);
        await flightPage.selectDepartureCity(data.flightBooking.departureCityCode);
        await flightPage.selectDestinationCity(data.flightBooking.destinationCityCode);
        await flightPage.selectFirstAvailableDepartDate();

        await flightPage.submitFlightSearch();
        await expect(flightTab).toHaveURL(/#search\.aspx\?mode=search/);
    });

    test('TC26 - Submit flight search with missing required details', async () => {
        const flightFormUrl = flightTab.url();

        await flightPage.submitFlightSearch();

        await expect(flightPage.originInput).toHaveAttribute('selectedvalue', '');
        await expect(flightPage.destinationInput).toHaveAttribute('selectedvalue', '');
        await expect(flightPage.searchFlightsBtn).toBeVisible();
        await expect(flightTab).toHaveURL(flightFormUrl);
    });
});
