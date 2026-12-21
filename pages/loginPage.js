


class LoginPage {
    constructor(page) {
        this.page = page;

        // Navigation locators
        this.myAccount = page.locator('a[title="My Account"]').first();
        this.loginLink = page.locator(
            'a[href*="route=account/login"]'
        ).first();

        // Login form locators
        this.emailInput = page.locator('#input-email');
        this.passwordInput = page.locator('#input-password');
        this.loginButton = page.locator('input[type="submit"]');

        // Error message locator
        this.errorMessage = page.locator('.alert-danger');
    }

    // Open website
    async navigate() {
    await this.page.goto(process.env.BASE_URL);
    }


    // Navigate to login page
    async openLoginPage() {
        await this.myAccount.click();
        await this.loginLink.click();
    }

    // Enter email
    async enterEmail(email) {
        await this.emailInput.fill(email);
    }

    // Enter password
    async enterPassword(password) {
        await this.passwordInput.fill(password);
    }

    // Enter both credentials
    async login(email, password) {
        await this.enterEmail(email);
        await this.enterPassword(password);
        await this.loginButton.click();
    }
}

module.exports = LoginPage;

