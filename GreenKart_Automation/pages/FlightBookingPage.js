class FlightBookingPage {

    constructor(page) {
        this.page = page;

        // Journey Type Radio Buttons
        this.oneWayRadio = page.locator('#ctl00_mainContent_rbtnl_Trip_0');
        this.roundTripRadio = page.locator('#ctl00_mainContent_rbtnl_Trip_1');

        // Origin & Destination Dropdowns
        this.originInput = page.locator('#ctl00_mainContent_ddl_originStation1_CTXT');
        this.destinationInput = page.locator('#ctl00_mainContent_ddl_destinationStation1_CTXT');
        this.destinationDropdownContainer = page.locator('#glsctl00_mainContent_ddl_destinationStation1_CTNR');

        // Date Picker & Search
        this.departDateInput = page.locator('#ctl00_mainContent_view_date1');
        this.activeCalendarDays = page.locator('#ui-datepicker-div td[data-handler="selectDay"] a');
        this.searchFlightsBtn = page.locator('#ctl00_mainContent_btn_FindFlights');
    }

    async selectJourneyType(type) {
        if (type === 'Round Trip') {
            await this.roundTripRadio.check();
        } else {
            await this.oneWayRadio.check();
        }
    }

    async selectDepartureCity(cityCode) {
        await this.originInput.click();
        await this.page.locator(`a[value="${cityCode}"]`).first().click();
    }

    async selectDestinationCity(cityCode) {
        await this.destinationDropdownContainer.locator(`a[value="${cityCode}"]`).click();
    }

    async selectFirstAvailableDepartDate() {
        await this.departDateInput.click();
        await this.activeCalendarDays.first().click();
    }

    async submitFlightSearch() {
        await this.searchFlightsBtn.click();
    }
}

module.exports = { FlightBookingPage };
