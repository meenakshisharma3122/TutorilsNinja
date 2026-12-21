

class RegisterPage {
    constructor(page) {
        this.page = page;

        // Navigation locators
        this.myAccount = page.locator('a[title="My Account"]').first();
        this.registerLink = page.locator(
            'a[href*="route=account/register"]'
        ).first();

        // Registration form locators
        this.firstName = page.locator('#input-firstname');
        this.lastName = page.locator('#input-lastname');
        this.email = page.locator('#input-email');
        this.telephone = page.locator('#input-telephone');
        this.password = page.locator('#input-password');
        this.passwordConfirm = page.locator('#input-confirm');

        // Newsletter locators
        this.newsletterYes = page.locator(
            'input[name="newsletter"][value="1"]'
        );
        this.newsletterNo = page.locator(
            'input[name="newsletter"][value="0"]'
        );

        // Privacy policy and submit
        this.privacyPolicy = page.locator('input[name="agree"]');
        this.submitButton = page.locator(
            '#content input[type="submit"]'
        );

        // Validation and success messages
        this.errorMessage = page.locator('.alert-danger');
        this.successHeading = page.getByRole('heading', {
            name: 'Your Account Has Been Created!'
        });
    }

    // Open website using baseURL from playwright.config.js
     async navigate() {
    await this.page.goto(process.env.Base_URL);
    }

    // Navigate to registration page
    async clickMyAccount() {
        await this.myAccount.click();
    }

    async clickRegister() {
        await this.registerLink.click();
    }

    // Fill registration form
    async fillForm(data) {
        await this.firstName.fill(data.firstName);
        await this.lastName.fill(data.lastName);
        await this.email.fill(data.email);
        await this.telephone.fill(data.telephone);
        await this.password.fill(data.password);
        await this.passwordConfirm.fill(data.passwordConfirm);
    }

    // Select newsletter preference
    async setNewsletterSubscription(subscribe) {
        if (subscribe) {
            await this.newsletterYes.check();
        } else {
            await this.newsletterNo.check();
        }
    }

    // Accept privacy policy
    async agreeToPrivacyPolicy() {
        await this.privacyPolicy.check();
    }

    // Submit registration form
    async submit() {
        await this.submitButton.click();
    }
}

module.exports = RegisterPage;

