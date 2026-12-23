import {test, expect} from '@playwright/test';
import productsData from '../data/productsData.json';
import {ProductsPage} from '../pages/productsPage';

let productsPage;

test.describe('Add to Cart',() => {
    test.beforeEach(async ({page}) =>
    {
        productsPage = new ProductsPage(page);
        await productsPage.goto();
     });

     test('Add products to the cart', async() => {

        for(const productName of productsData.products)
        {
           await productsPage.addProductToCart(productName);
        }
     });

});