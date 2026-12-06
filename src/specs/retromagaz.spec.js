const homePage = require('../po/pages/home.page');
const categoryPage = require('../po/pages/category.page');
const deliveryPage = require('../po/pages/delivery.page');

describe('RetroMagaz E2E Test Suite', () => {
    beforeEach(async () => {
        await homePage.open();
    });

    it('1. Should open Home page and display header, logo, and footer (CSS locators)', async () => {
        await expect(browser).toHaveUrl(expect.stringContaining('retromagaz.com'));
        await expect(homePage.header).toBeDisplayed();
        await expect(homePage.logo).toBeDisplayed();
        await expect(homePage.footer).toBeExisting();
    });

    it('2. Should search for PlayStation products and open Search Results page (CSS attribute locator)', async () => {
        await homePage.searchFor('PlayStation');

        await browser.waitUntil(
            async () => (await browser.getUrl()) !== 'https://retromagaz.com/',
            { timeout: 10000, timeoutMsg: 'URL did not change after search' }
        );

        await expect(homePage.pageHeading).toBeDisplayed();
    });

    it('3. Should navigate to PlayStation category page and display heading (XPath locator)', async () => {
        await homePage.playstationLink.waitForClickable();
        await homePage.playstationLink.click();

        await expect(categoryPage.pageHeading).toBeDisplayed();
        const headingText = await categoryPage.pageHeading.getText();
        await expect(headingText.length).toBeGreaterThan(0);
    });

    it('4. Should display products on the PlayStation category page (XPath & CSS $$ locators)', async () => {
        await homePage.playstationLink.waitForClickable();
        await homePage.playstationLink.click();

        await browser.waitUntil(
            async () => (await categoryPage.productLinks.length) > 0 || (await categoryPage.buyButtons.length) > 0,
            { timeout: 10000, timeoutMsg: 'No products found on category page' }
        );

        await expect(categoryPage.pageHeading).toBeDisplayed();
    });

    it('5. Should navigate to Nintendo category page via link text (WDIO partial link text locator)', async () => {
        await homePage.nintendoLink.waitForClickable();
        await homePage.nintendoLink.click();

        await expect(categoryPage.pageHeading).toBeDisplayed();
        await expect(browser).toHaveUrl(expect.stringContaining('nintendo'));
    });
    it('6. Should open the first product details page from PlayStation category', async () => {
    await pages('home').header.openCategory('playstation');
    const categoryUrl = await browser.getUrl();

    await pages('category').openFirstProduct();

    await browser.waitUntil(
        async () => (await browser.getUrl()) !== categoryUrl,
        { timeout: 10000, timeoutMsg: 'Product page did not open' }
    );
    const productTitle = await pages('category').getHeadingText();
    await expect(productTitle.length).toBeGreaterThan(0);
});
});