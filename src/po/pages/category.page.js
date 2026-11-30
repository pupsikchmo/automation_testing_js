const BasePage = require('./base.page');

class CategoryPage extends BasePage {
    get productLinks() {
        return $$('main a[href*="/product/"], a[href*="/catalog/"]');
    }

    get buyButtons() {
        return $$('//button[contains(., "Купити") or contains(., "В кошик")]');
    }
}

module.exports = new CategoryPage();