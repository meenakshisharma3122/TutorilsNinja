

const { test, expect } = require('../../fixtures/loginFixture');
const CheckoutPage = require('../../pages/CheckoutPage');

test.describe('Checkout Functionality', () => {

    test('TC05 - Verify product checkout navigation',
        async ({ loginPage }) => {

        const checkout = new CheckoutPage(loginPage);

        // Step 1: Navigate directly to product ID 40
        await loginPage.goto(
            'https://tutorialsninja.com/demo/index.php?route=product/product&product_id=40'
        );

        // Step 2: Verify product page
       await expect(
    loginPage.getByRole('heading', { name: 'iPhone', exact: true })
).toBeVisible();

        console.log(
    'Product Name:',
    await loginPage.getByRole(
        'heading',
        { name: 'iPhone', exact: true }
    ).textContent()
);

        // Step 3: Verify product availability
        const availability = loginPage.locator('#content li')
            .filter({ hasText: 'Availability:Out Of Stock' });

        await expect(availability).toContainText(/Out Of Stock/i);

        console.log(
            'Product Availability:',
            await availability.textContent()
        );

        // Step 4: Add product to cart
        await loginPage.locator('#button-cart').click();

        // Step 5: Verify success notification
        await expect(loginPage.locator('.alert-success'))
            .toContainText(/success.*added/i);

        // Step 6: Open cart dropdown
        await checkout.openCart();

        // Step 7: Click View Cart
        await checkout.clickViewCart();

        await expect(loginPage).toHaveURL(
            /route=checkout\/cart/
        );

        // Step 8: Verify product in cart
        await expect(
            loginPage.locator('#content')
        ).toContainText('iPhone');

        // Step 9: Proceed to checkout
        // await loginPage.locator(
        //     'a[href*="route=checkout/checkout"]'
        // ).first().click();

        // // Step 10: Verify checkout page
        // await expect(loginPage).toHaveURL(
        //     /route=checkout\/checkout/
        // );

        // console.log('Checkout page opened successfully');

    });

});
