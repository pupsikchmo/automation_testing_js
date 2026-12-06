const BaseComponent = require('./base.component');

class HeaderComponent extends BaseComponent {
    constructor() {
        super('header');
    }

    get logo() {
        return $('header a[href="/"], header img');
    }

    get searchInput() {
        return $('header input');
    }

    categoryLink(name) {
        const selectors = {
            playstation: '//a[contains(., "PlayStation") or contains(@href, "playstation")]',
            nintendo: '//a[contains(., "Nintendo") or contains(., "NINTENDO") or contains(@href, "nintendo")]',
            xbox: '//a[contains(., "Xbox") or contains(., "XBOX") or contains(@href, "xbox")]',
        };
        return $(selectors[name.toLowerCase()]);
    }

    async searchFor(query) {
        await this.searchInput.waitForDisplayed();
        await this.searchInput.setValue(query);
        await browser.keys('Enter');
    }

    async openCategory(name) {
        const link = this.categoryLink(name);
        await link.waitForClickable();
        await link.click();
    }
}

module.exports = HeaderComponent;