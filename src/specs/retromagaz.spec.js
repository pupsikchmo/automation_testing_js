const { pages } = require('../po');

describe('RetroMagaz E2E Test Suite (POM)', () => {
    beforeEach(async () => {
        await pages('home').open();
    });

    it('1. Should open Home page and display header, logo, and footer', async () => {
        await expect(browser).toHaveUrl(expect.stringContaining('retromagaz.com'));
        await expect(pages('home').header.rootEl).toBeDisplayed();
        await expect(pages('home').header.logo).toBeDisplayed();
        await expect(pages('home').footer.rootEl).toBeExisting();
    });

    it('2. Should search for PlayStation products and open Search Results page', async () => {
        await pages('home').header.searchFor('PlayStation');
        await pages('search').waitForResults();

        await expect(pages('search').pageHeading).toBeDisplayed();
    });

    it('3. Should navigate to PlayStation category page and display heading', async () => {
        await pages('home').header.openCategory('playstation');

        const headingText = await pages('category').getHeadingText();
        await expect(headingText.length).toBeGreaterThan(0);
    });

    it('4. Should display products on the PlayStation category page', async () => {
        await pages('home').header.openCategory('playstation');
        await pages('category').waitForProducts();

        await expect(pages('category').pageHeading).toBeDisplayed();
    });

    it('5. Should navigate to Nintendo category page via link text', async () => {
        await pages('home').header.openCategory('nintendo');

        await expect(pages('category').pageHeading).toBeDisplayed();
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