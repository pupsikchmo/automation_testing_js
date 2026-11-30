const BasePage = require('./base.page');

class HomePage extends BasePage {
    get playstationLink() {
        return $('//a[contains(., "PlayStation") or contains(@href, "playstation")]');
    }

    get nintendoLink() {
        return $('*=Nintendo');
    }

    get logo() {
        return $('header a[href="/"], header img');
    }

    async open() {
        await super.open('/');
    }
}

module.exports = new HomePage();