# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: flight-booking\flightBooking.spec.js >> Flight Booking Module (TC20 - TC26) >> TC26 - Submit flight search with missing required details
- Location: GreenKart_Automation\tests\flight-booking\flightBooking.spec.js:57:5

# Error details

```
Error: expect(locator).toHaveValue(expected) failed

Locator:  locator('#ctl00_mainContent_ddl_originStation1_CTXT')
Expected: ""
Received: "Departure City"
Timeout:  3000ms

Call log:
  - Expect "toHaveValue" locator('#ctl00_mainContent_ddl_originStation1_CTXT') with timeout 3000ms
  - waiting for locator('#ctl00_mainContent_ddl_originStation1_CTXT')
    10 × locator resolved to <input selectedtext="" selectedvalue="" autocomplete="off" class="select_CTXT" menuselection="false" value="Departure City" id="ctl00_mainContent_ddl_originStation1_CTXT" name="ctl00_mainContent_ddl_originStation1_CTXT"/>
       - unexpected value "Departure City"

```

```yaml
- textbox: Departure City
```

# Test source

```ts
  1  | const { test, expect } = require('../../fixtures/testFixtures');
  2  | const { FlightBookingPage } = require('../../pages/FlightBookingPage');
  3  | 
  4  | test.describe('Flight Booking Module (TC20 - TC26)', () => {
  5  |     let flightTab;
  6  |     let flightPage;
  7  | 
  8  |     test.beforeEach(async ({ homePage }) => {
  9  |         await homePage.open();
  10 |         flightTab = await homePage.openFlightBookingInNewTab();
  11 |         flightPage = new FlightBookingPage(flightTab);
  12 |     });
  13 | 
  14 |     test.afterEach(async () => {
  15 |         if (flightTab && !flightTab.isClosed()) {
  16 |             await flightTab.close();
  17 |         }
  18 |     });
  19 | 
  20 |     test('TC20 - Verify flight booking homepage form is displayed', async () => {
  21 |         await expect(flightPage.originInput).toBeVisible();
  22 |         await expect(flightPage.destinationInput).toBeVisible();
  23 |         await expect(flightPage.searchFlightsBtn).toBeVisible();
  24 |     });
  25 | 
  26 |     test('TC21 - Select departure city', async ({ data }) => {
  27 |         await flightPage.selectDepartureCity(data.flightBooking.departureCityCode);
  28 |         await expect(flightPage.originInput).toHaveValue(data.flightBooking.departureCityName);
  29 |     });
  30 | 
  31 |     test('TC22 - Select destination city', async ({ data }) => {
  32 |         await flightPage.selectDepartureCity(data.flightBooking.departureCityCode);
  33 |         await flightPage.selectDestinationCity(data.flightBooking.destinationCityCode);
  34 |         await expect(flightPage.destinationInput).toHaveValue(data.flightBooking.destinationCityName);
  35 |     });
  36 | 
  37 |     test('TC23 - Select journey type', async ({ data }) => {
  38 |         await flightPage.selectJourneyType(data.flightBooking.journeyType);
  39 |         await expect(flightPage.roundTripRadio).toBeChecked();
  40 |     });
  41 | 
  42 |     test('TC24 - Enter departure date', async () => {
  43 |         await flightPage.selectFirstAvailableDepartDate();
  44 |         await expect(flightPage.departDateInput).not.toHaveValue('');
  45 |     });
  46 | 
  47 |     test('TC25 - Submit flight search with valid details', async ({ data }) => {
  48 |         await flightPage.selectJourneyType(data.flightBooking.journeyType);
  49 |         await flightPage.selectDepartureCity(data.flightBooking.departureCityCode);
  50 |         await flightPage.selectDestinationCity(data.flightBooking.destinationCityCode);
  51 |         await flightPage.selectFirstAvailableDepartDate();
  52 | 
  53 |         await flightPage.submitFlightSearch();
  54 |         await expect(flightPage.searchFlightsBtn).toBeVisible();
  55 |     });
  56 | 
  57 |     test('TC26 - Submit flight search with missing required details', async () => {
  58 |         await flightPage.submitFlightSearch();
> 59 |         await expect(flightPage.originInput).toHaveValue('');
     |                                              ^ Error: expect(locator).toHaveValue(expected) failed
  60 |         await expect(flightPage.searchFlightsBtn).toBeVisible();
  61 |     });
  62 | });
  63 | 
```