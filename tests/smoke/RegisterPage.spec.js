
const { test, expect } = require('@playwright/test');
const RegisterPage = require('../../pages/RegisterPage');

test.describe('Registration Functionality', () => {

    test('Verify successful registration with valid details', async ({ page }) => {

        const registerPage = new RegisterPage(page);

        // Open website using URL from .env
        await registerPage.navigate();

        // Navigate to Registration page
        await registerPage.clickMyAccount();
        await registerPage.clickRegister();

        // Fill registration form
        await registerPage.fillForm({
            firstName: 'John',
            lastName: 'Smith',
            email: `john.smith${Date.now()}@example.com`,
            telephone: '9876543210',
            password: 'Test@12345',
            passwordConfirm: 'Test@12345'
        });

        // Select newsletter preference
        await registerPage.setNewsletterSubscription(false);

        // Accept Privacy Policy
        await registerPage.agreeToPrivacyPolicy();

        // Submit registration
        await registerPage.submit();

        // Verify successful registration
        await expect(page).toHaveURL(/route=account\/success/, {
            timeout: 15000
        });

        await expect(
            page.getByRole('heading', {
                name: 'Your Account Has Been Created!'
            })
        ).toBeVisible();

    });

});
