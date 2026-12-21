

class CheckoutPage {

    constructor(page) {
        this.page = page;

        // Shopping cart
        this.cartButton = page.locator('#cart > button');

        this.viewCartButton = page.locator(
            '#cart a[href*="route=checkout/cart"]'
        );

        this.checkoutButton = page.locator(
            '#cart a[href*="route=checkout/checkout"]'
        );
    }

    // Open cart dropdown
    async openCart() {
        await this.cartButton.click();
    }

    // Click View Cart
    async clickViewCart() {
        await this.viewCartButton.waitFor({
            state: 'visible'
        });

        await this.viewCartButton.click();
    }

    // Click Checkout
    async clickCheckout() {
        await this.checkoutButton.waitFor({
            state: 'visible'
        });

        await this.checkoutButton.click();
    }

}

module.exports = CheckoutPage;
