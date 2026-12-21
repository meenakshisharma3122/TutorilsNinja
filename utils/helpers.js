
class LoginPage {
    constructor(page) {
        this.page = page;

        // Locators
        this.myAccount = page.getByRole('button', {
            name: 'My Account'
        });

        this.loginLink = page.getByRole('link', {
            name: 'Login',
            exact: true
        });

        this.emailInput = page.locator('#input-email');
        this.passwordInput = page.locator('#input-password');
        this.loginButton = page.locator('input[type="submit"]');

        this.errorMessage = page.locator('.alert-danger');
    }

    // Open login page
    async navigate() {
        await this.page.goto('/');
    }

    // Open My Account menu
    async clickMyAccount() {
        await this.myAccount.click();
    }

    // Click Login
    async clickLogin() {
        await this.loginLink.click();
    }

    // Enter credentials
    async enterCredentials(email, password) {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
    }

    // Submit login form
    async submitLogin() {
        await this.loginButton.click();
    }
}

module.exports = LoginPage;
