class DealsPage {

    constructor(page) {
        this.page = page;
        this.searchField = page.locator('#search-field');
        this.offersTable = page.locator('table.table-bordered');
        this.tableHeaders = this.offersTable.locator('thead th');
        this.tableRows = this.offersTable.locator('tbody tr');
    }

    async getHeaderTexts() {
        return await this.tableHeaders.allTextContents();
    }
}

module.exports = { DealsPage };
