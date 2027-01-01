import { test, expect } from '@playwright/test';
import productsData from '../data/productsData.json';
import { ProductsPage } from '../pages/productsPage';
import { CartPage } from '../pages/cartPage';
import { ProductsDetailPage } from '../pages/productsDetailPage';
import { CartModal } from '../pages/cartModal';

let productsPage;
let cartPage;
let productsDetailPage;
let cartModal;

async function verifyCart(expectedProductName, expectedQuantity) {
    await cartPage.goto();
    await expect(cartPage.rows).toHaveCount(productsData.products.length);

    for (let i = 0; i < productsData.products.length; i++) {
        const { productName, price, quantity, total } = await cartPage.getRowDetails(i);
        expect(productName).toBe(expectedProductName[i]);
        expect(quantity).toBe(expectedQuantity);
        expect(price * quantity).toBe(total);
    }
}

test.describe('Add to Cart', () => {
    test.beforeEach(async ({ page }) => {
        productsPage = new ProductsPage(page);
        cartPage = new CartPage(page);
        productsDetailPage = new ProductsDetailPage(page);
        cartModal = new CartModal(page);
        
    });

    test('Add products to the cart @smoke', async () => {
        await test.step('Add products to a cart', async () => {
            await productsPage.goto();
            for (const productName of productsData.products) {
                await productsPage.addProductToCart(productName);
                await cartModal.continueShopping();
            }
        });
        await test.step('Verify cart', async () => {
            await verifyCart(productsData.products, productsData.defaultQuantity);
        });
    });

        test('Add products to the cart using products detail page', async () =>
        {
          await test.step('Add products from a detail page', async () => {
            for (const productName of productsData.products) {
                await productsPage.goto();
                await productsPage.viewProduct(productName);
                await expect(productsDetailPage.productName).toHaveText(productName);
                await productsDetailPage.addToCart(productsData.quantity);
                await cartModal.continueShopping();
            }
        });

          await test.step('Verify cart', async () => {
          await verifyCart(productsData.products, productsData.quantity);
        });

        });
    });

