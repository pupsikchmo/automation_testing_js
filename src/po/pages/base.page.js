class BasePage {
    get header() {
        return $('header');
    }

    get footer() {
        return $('footer');
    }

    get searchInput() {
    return $('header input');
    }

    get pageHeading() {
        return $('//h1');
    }

    async open(path = '/') {
        await browser.url(path);
    }

    async searchFor(query) {
        await this.searchInput.waitForDisplayed();
        await this.searchInput.setValue(query);
        await browser.keys('Enter');
    }
}

module.exports = BasePage;