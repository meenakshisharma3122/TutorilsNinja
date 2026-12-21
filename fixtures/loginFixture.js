
const { test: base, expect } = require('@playwright/test');
const LoginPage = require('../pages/loginPage');

exports.test = base.extend({

    loginPage: async ({ page }, use) => {

        const loginPage = new LoginPage(page);

        // Navigate to website
        await loginPage.navigate();

        // Open login page
        await loginPage.openLoginPage();

        // Login using valid credentials
        await loginPage.login(
            process.env.LOGIN_EMAIL,
            process.env.LOGIN_PASSWORD
        );

        // Verify successful login
        await expect(page).toHaveURL(/route=account\/account/);

        await use(page);
    }

});

exports.expect = expect;
