
const { test, expect } = require('../../fixtures/loginFixture');

test.describe('Logout Functionality', () => {

    // TC13 - Verify My Account dropdown
//    test('TC13 - Verify My Account dropdown', async ({ loginPage }) => {

//     await loginPage.locator('a[title="My Account"]').click();

//     const logoutOption = loginPage
//         .locator('#top-links')
//         .getByRole('link', { name: 'Logout' });

//     await expect(logoutOption).toBeVisible();

//     console.log('My Account dropdown displayed');
// });

//     // TC14 - Verify Logout option
//    test('TC14 - Verify Logout option', async ({ loginPage }) => {

//     await loginPage.locator('a[title="My Account"]').click();

//     const logoutOption = loginPage
//         .locator('#top-links')
//         .getByRole('link', { name: 'Logout' });

//     await expect(logoutOption).toBeVisible();
//     await expect(logoutOption).toHaveAttribute(
//         'href',
//         /route=account\/logout/
//     );

//     console.log('Logout option is visible');
// });

    
   // TC15 - Verify successful logout
// test('TC15 - Verify successful logout', async ({ loginPage }) => {

//     // Open My Account dropdown
//     await loginPage.locator('a[title="My Account"]').click();

//     // Click Logout from top navigation
//     await loginPage.locator('#top-links')
//         .getByRole('link', { name: 'Logout' })
//         .click();

//     // Verify logout URL
//     await expect(loginPage).toHaveURL(/route=account\/logout/);

//     // Verify logout heading
//     await expect(
//         loginPage.getByRole('heading', { name: 'Account Logout' })
//     ).toBeVisible();

//     console.log('User logged out successfully');
// });

//     // TC16 - Verify logout confirmation message
//     // TC16 - Verify logout confirmation message
// test('TC16 - Verify logout confirmation message', async ({ loginPage }) => {

//     // Open My Account dropdown
//     await loginPage.locator('a[title="My Account"]').click();

//     // Click Logout
//     await loginPage.locator('#top-links')
//         .getByRole('link', { name: 'Logout' })
//         .click();

//     // Verify logout confirmation message
//     await expect(loginPage.locator('#content'))
//         .toContainText(/You have been logged off your account/i);

//     console.log('Logout confirmation message displayed');

// });

    // TC17 - Verify Continue button after logout
    
// TC17 - Verify Continue button after logout
// test('TC17 - Verify Continue button after logout', async ({ loginPage }) => {

//     // Open My Account dropdown
//     await loginPage.locator('a[title="My Account"]').click();

//     // Click Logout
//     await loginPage.locator('#top-links')
//         .getByRole('link', { name: 'Logout' })
//         .click();

//     // Verify logout page
//     await expect(
//         loginPage.getByRole('heading', { name: 'Account Logout' })
//     ).toBeVisible();

//     // Click Continue
//     const continueButton = loginPage.getByRole('link', {
//         name: 'Continue'
//     });

//     await expect(continueButton).toBeVisible();
//     await continueButton.click();

//     // Verify homepage
//     await expect(loginPage).toHaveURL(/route=common\/home/);

//     console.log('Redirected to homepage successfully');
// });

    // TC18 - Verify login page after logout
    // TC18 - Verify login page after logout
// test('TC18 - Verify login page after logout', async ({ loginPage }) => {

//     // Open My Account dropdown
//     await loginPage.locator('a[title="My Account"]').click();

//     // Click Logout
//     await loginPage.locator('#top-links')
//         .getByRole('link', { name: 'Logout' })
//         .click();

//     // Verify logout page
//     await expect(
//         loginPage.getByRole('heading', { name: 'Account Logout' })
//     ).toBeVisible();

//     // Navigate to login page
//     await loginPage.goto('/index.php?route=account/login');

//     // Verify login page
//     await expect(
//         loginPage.getByRole('heading', { name: 'Returning Customer' })
//     ).toBeVisible();

//     console.log('Login page displayed successfully');
// });
    // TC19 - Verify account access after logout
    // TC19 - Verify account access after logout
test('TC19 - Verify account access after logout', async ({ loginPage }) => {

    // Open My Account dropdown
    await loginPage.locator('a[title="My Account"]').click();

    // Click Logout
    await loginPage.locator('#top-links')
        .getByRole('link', { name: 'Logout' })
        .click();

    // Verify successful logout
    await expect(
        loginPage.getByRole('heading', { name: 'Account Logout' })
    ).toBeVisible();

    // Try accessing protected account page
    await loginPage.goto(
        'https://tutorialsninja.com/demo/index.php?route=account/account'
    );

    // Verify redirection to login page
    await expect(loginPage).toHaveURL(/route=account\/login/);

    console.log('Unauthenticated user redirected to login');

});
    // TC20 - Verify browser back after logout
    // TC20 - Verify browser back after logout

test('TC20 - Verify browser back after logout', async ({ loginPage }) => {

    // Open My Account dropdown
    await loginPage.locator('a[title="My Account"]').click();

    // Click Logout
    await loginPage.locator('#top-links')
        .getByRole('link', { name: 'Logout' })
        .click();

    // Verify logout page
    await expect(
        loginPage.getByRole('heading', { name: 'Account Logout' })
    ).toBeVisible();

    // Click Continue to homepage
    await loginPage.getByRole('link', { name: 'Continue' }).click();

    // Verify homepage
    await expect(loginPage).toHaveURL(/route=common\/home/);

    // Browser back
    await loginPage.goBack();

    // Verify user cannot access account page
    await expect(
        loginPage.getByRole('heading', { name: 'Account Logout' })
    ).toBeVisible();

    console.log('Browser back after logout verified successfully');
});

});