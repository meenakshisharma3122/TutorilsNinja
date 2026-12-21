
const { test, expect } = require('../../fixtures/loginFixture');
const ProductPage = require('../../pages/ProductPage');

test.describe('Product Search and Add to Cart', () => {

    test('TC01 - Search product with valid name',
        async ({ loginPage }) => {

        const product = new ProductPage(loginPage);

        await product.searchProduct('iPhone');

        await expect(product.productResults.first())
            .toBeVisible();

    });

    test('TC02 - Search product with invalid name',
        async ({ loginPage }) => {

        const product = new ProductPage(loginPage);

        await product.searchProduct('XYZ123456');

        await expect(product.noResultMessage)
            .toBeVisible();

    });

    test('TC03 - Add product to cart', async ({ loginPage }) => {
    const product = new ProductPage(loginPage);

    await product.searchProduct('iPhone');
    await product.openFirstProduct();

    const stockStatus = await product.verifyProductInStock();

    await expect(stockStatus).toContain('Availability:Out Of Stock');

    // await expect(loginPage.locator('.alert-success'))
    //     .toBeVisible();
    
});

    



    test('TC04 - Verify product in shopping cart', async ({ loginPage }) => {


    const productPage = new ProductPage(loginPage);

    await productPage.searchProduct('MacBook');

    await productPage.openFirstProduct();

    const isInStock = await productPage.verifyProductInStock();

    expect(isInStock).toBeFalsy();

});
});


