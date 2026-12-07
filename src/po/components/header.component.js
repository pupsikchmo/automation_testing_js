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

    async searchFor(query) {
        await this.searchInput.waitForDisplayed();
        await this.searchInput.setValue(query);
        await browser.keys('Enter');
    }

    async openCategory(name) {
        const selectors = {
            playstation: '//a[contains(., "PlayStation") or contains(@href, "playstation")]',
            nintendo: '//a[contains(., "Nintendo") or contains(., "NINTENDO") or contains(@href, "nintendo")]',
            xbox: '//a[contains(., "Xbox") or contains(., "XBOX") or contains(@href, "xbox")]',
        };
        const links = await $$(selectors[name.toLowerCase()]);
        for (const link of links) {
            if (await link.isDisplayed()) {
                await link.waitForClickable();
                await link.click();
                return;
            }
        }
        throw new Error(`No visible category link found for: ${name}`);
    }
}

module.exports = HeaderComponent;