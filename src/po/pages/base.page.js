const HeaderComponent = require('../components/header.component');
const FooterComponent = require('../components/footer.component');

class BasePage {
    constructor(url = '/') {
        this.url = url;
        this.header = new HeaderComponent();
        this.footer = new FooterComponent();
    }

    get pageHeading() {
        return $('//h1');
    }

    async open() {
        await browser.url(this.url);
    }

    async getHeadingText() {
        await this.pageHeading.waitForDisplayed();
        return this.pageHeading.getText();
    }
}

module.exports = BasePage;