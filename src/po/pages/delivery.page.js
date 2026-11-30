const BasePage = require('./base.page');

class DeliveryPage extends BasePage {
    get mainContent() {
        return $('//main');
    }
}

module.exports = new DeliveryPage();