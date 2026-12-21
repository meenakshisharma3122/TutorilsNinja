
class LogoutPage {
    constructor(page) {
        this.page = page;

        this.myAccount = page.locator('a[title="My Account"]');
        this.logoutLink = page.locator('a[href*="route=account/logout"]');
        this.logoutHeading = page.getByRole('heading', {
            name: 'Account Logout'
        });
        this.logoutMessage = page.locator('#content');
        this.continueButton = page.getByRole('link', {
            name: 'Continue'
        });
    }

    async clickMyAccount() {
        await this.myAccount.click();
    }

    async clickLogout() {
        await this.logoutLink.click();
    }

    async verifyLogoutPage() {
        await this.logoutHeading.waitFor({ state: 'visible' });
    }

    async clickContinue() {
        await this.continueButton.click();
    }
}

module.exports = LogoutPage;
