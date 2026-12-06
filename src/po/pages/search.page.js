const BasePage = require('./base.page');

class SearchPage extends BasePage {
    async waitForResults() {
        await browser.waitUntil(
            async () => (await browser.getUrl()) !== 'https://retromagaz.com/',
            { timeout: 10000, timeoutMsg: 'URL did not change after search' }
        );
    }
}

module.exports = SearchPage;