const { Given, When, Then } = require('@wdio/cucumber-framework');
const { pages } = require('../../po');

Given('I open the RetroMagaz home page', async () => {
    await pages('home').open();
});

When('I search for {string}', async (query) => {
    await pages('home').header.searchFor(query);
});

When('I navigate to the {string} category', async (category) => {
    await pages('home').header.openCategory(category);
});

When('I open the first product from the category', async () => {
    const categoryUrl = await browser.getUrl();
    await pages('category').openFirstProduct();
    await browser.waitUntil(
        async () => (await browser.getUrl()) !== categoryUrl,
        { timeout: 10000, timeoutMsg: 'Product page did not open' }
    );
});

Then('the current URL should contain {string}', async (expectedUrl) => {
    await expect(browser).toHaveUrl(expect.stringContaining(expectedUrl));
});

Then('the header and logo should be displayed', async () => {
    await expect(pages('home').header.rootEl).toBeDisplayed();
    await expect(pages('home').header.logo).toBeDisplayed();
});

Then('the footer should exist on the page', async () => {
    await expect(pages('home').footer.rootEl).toBeExisting();
});

Then('the search results page should be displayed', async () => {
    await pages('search').waitForResults();
    await expect(pages('search').pageHeading).toBeDisplayed();
});

Then('products should be displayed on the category page', async () => {
    await pages('category').waitForProducts();
});

Then('the page heading should be displayed', async () => {
    await expect(pages('category').pageHeading).toBeDisplayed();
});

Then('the page heading should be displayed and not empty', async () => {
    const headingText = await pages('category').getHeadingText();
    await expect(headingText.length).toBeGreaterThan(0);
});