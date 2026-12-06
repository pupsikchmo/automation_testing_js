const BasePage = require('./base.page');

class CategoryPage extends BasePage {
    get productLinks() {
        return $$('main a[href*="/product/"], a[href*="/catalog/"]');
    }

    get buyButtons() {
        return $$('//button[contains(., "Купити") or contains(., "В кошик")]');
    }

    async waitForProducts() {
        await browser.waitUntil(
            async () => (await this.productLinks.length) > 0 || (await this.buyButtons.length) > 0,
            { timeout: 10000, timeoutMsg: 'No products found on category page' }
        );
    }

    async openFirstProduct() {
        await this.waitForProducts();
        await this.productLinks[0].waitForClickable();
        await this.productLinks[0].click();
    }
}

module.exports = CategoryPage;