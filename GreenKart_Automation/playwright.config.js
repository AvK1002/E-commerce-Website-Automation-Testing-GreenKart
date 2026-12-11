
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({

    testDir: path.join(__dirname, 'tests'),

    timeout: 30000,

    expect: {
        timeout: 3000
    },

    fullyParallel: false,

    retries: 0,

    reporter: [
        ['list'],
        ['allure-playwright']
    ],

    use: {
        baseURL: process.env.BASE_URL,
        browserName: 'chromium',
        headless: false,
        launchOptions: {
            slowMo: 1000
        },
        screenshot: 'only-on-failure',
        video: 'retain-on-failure',
        trace: 'retain-on-failure'
    }
});
