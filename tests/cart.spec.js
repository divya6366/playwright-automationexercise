import {test, expect} from '@playwright/test';
import productsData from '../data/productsData.json';
import {ProductsPage} from '../pages/productsPage';
import {CartPage} from '../pages/cartPage';

let productsPage;
let cartPage;

test.describe('Add to Cart',() => {
    test.beforeEach(async ({page}) =>
    {
        productsPage = new ProductsPage(page);
        cartPage = new CartPage(page);
        await productsPage.goto();
     });

     test('Add products to the cart', async() => {
       await test.step('Add products to a cart', async() =>
          {
        for(const productName of productsData.products)
        {
           await productsPage.addProductToCart(productName);
        }
    });
    await test.step('Verify cart', async() =>
    {
        await cartPage.goto();
        await expect(cartPage.rows).toHaveCount(productsData.products.length);
        for(let i=0; i<productsData.products.length; i++)
        {
            const {price, quantity, total} = await cartPage.getRowDetails(i);
            expect(price * quantity).toBe(total);
        }
    });
     });

});