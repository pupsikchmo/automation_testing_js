const { existsSync, mkdirSync } = require('fs');
const allure = require('allure-commandline');

exports.config = {
    runner: 'local',
    specs: [
        './src/specs/**/*.js'
    ],
    exclude: [],
    maxInstances: 2,

    // capabilities: [
    //     { browserName: 'chrome' },
    //     { browserName: 'firefox' }
    // ],

    capabilities: [
    {
        browserName: 'chrome',
        'goog:chromeOptions': { args: ['--headless=new', '--window-size=1920,1080'] }
    },
    {
        browserName: 'firefox',
        'moz:firefoxOptions': { args: ['-headless', '--width=1920', '--height=1080'] }
    }
    ],

    strictSelectors: false,

    logLevel: 'warn',
    bail: 0,
    baseUrl: 'https://retromagaz.com',
    waitforTimeout: 15000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,

    framework: 'mocha',

    reporters: [
        'spec',
        ['allure', {
            outputDir: 'allure-results',
            disableWebdriverStepsReporting: true,
            disableWebdriverScreenshotsReporting: false,
        }]
    ],

    mochaOpts: {
        ui: 'bdd',
        timeout: 60000
    },

    // before: async function () {
    //     await browser.maximizeWindow();
    // },

    afterTest: async function (test, context, result) {
        if (result.error) {
            const safeTitle = test.title.replace(/[^a-zA-Z0-9_-]/g, '_');
            const browserName = browser.capabilities.browserName || 'browser';
            const filename = `${browserName}_${safeTitle}.png`;
            const dirPath = './artifacts/screenshots/';

            if (!existsSync(dirPath)) {
                mkdirSync(dirPath, { recursive: true });
            }

            await browser.saveScreenshot(dirPath + filename);
            console.log(`Screenshot saved: ${dirPath + filename}`);
        }
    },

    onComplete: function () {
        const reportError = new Error('Could not generate Allure report');
        const generation = allure(['generate', 'allure-results', '--clean']);

        return new Promise((resolve, reject) => {
            const generationTimeout = setTimeout(() => reject(reportError), 10000);

            generation.on('exit', function (exitCode) {
                clearTimeout(generationTimeout);
                if (exitCode !== 0) {
                    return reject(reportError);
                }
                console.log('Allure report successfully generated');
                resolve();
            });
        });
    },
};