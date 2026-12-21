require('dotenv').config();
console.log('BASE URL:', process.env.BASE_URL);
const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({

    // Test folder
    testDir: './tests',
    

    // Run tests in parallel
    fullyParallel: true,

    // Prevent accidental test.only in CI
    forbidOnly: !!process.env.CI,

    // Retry failed tests
    retries: 0,

    // Parallel workers
    workers: 3,

    // Test timeout
    timeout: 60000,

    // Assertions timeout
    expect: {
        timeout: 60000
    },

    // Reports
    reporter: [
        ['list'],
        ['html', {
            outputFolder: 'playwright-report',
            open: 'never'
        }]
    ],

    // Common browser settings
    use: {
    baseURL: process.env.BASE_URL,
    

    headless: false,

    viewport: {
        width: 1366,
        height: 768
    },

    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry'
},

        
    // Browser configurations
    projects: [
        {
            name: 'chromium',
            use: {
                ...devices['Desktop Chrome']
            }
        },

        {
            name: 'firefox',
            use: {
                ...devices['Desktop Firefox']
            }
        },

        {
            name: 'webkit',
            use: {
                ...devices['Desktop Safari']
            }
        }
    ]

});
