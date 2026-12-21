

const { test, expect } = require('@playwright/test');
const LoginPage = require('../../pages/LoginPage');
const fs = require('fs');
const path = require('path');
const { parse } = require('csv-parse/sync');

// Read CSV file
const csvPath = path.join(__dirname, '../../test-data/login-data.csv');

const csvData = fs.readFileSync(csvPath, 'utf-8');

const loginTestData = parse(csvData, {
    columns: true,
    skip_empty_lines: true,
    trim: true
});

// Create individual tests from CSV rows
test.describe('CSV Driven Login Tests', () => {

    for (const data of loginTestData) {

        test(data.testCase, async ({ page }) => {

            const loginPage = new LoginPage(page);

            // Open website
            await loginPage.navigate();

            // Navigate to login page
            await loginPage.openLoginPage();

            // Enter CSV credentials and submit
            await loginPage.login(data.email, data.password);

            // Positive test case
            if (data.expectedResult === 'success') {

                await expect(page).toHaveURL(/route=account\/account/);

                await expect(
                    page.getByRole('heading', { name: 'My Account' })
                ).toBeVisible();

            }

            // Negative test case
            else if (data.expectedResult === 'failure') {

                await expect(loginPage.errorMessage).toBeVisible();

            }

            // Empty field test cases
           else if (data.expectedResult === 'empty') {

    await expect(page).toHaveURL(/route=account\/login/);

    await expect(loginPage.emailInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();

    const emailValue = await loginPage.emailInput.inputValue();
    const passwordValue = await loginPage.passwordInput.inputValue();

    expect(emailValue).toBe('');
    expect(passwordValue).toBe('');
}

        });

    }

});
