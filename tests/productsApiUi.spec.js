import {test, expect} from '../fixtures/pageFixtures';

test('test first product name and price is same for both API and UI tests', async ({ request, productsPage}) => {
    const response = await request.get('/api/productsList');
    expect(response.status()).toBe(200);
    const body = await response.json();
    const apiProductName = await body.products[0].name;
    const apiProductPrice = await body.products[0].price;
    await productsPage.goto();
    const { name, price } = await productsPage.getCardById(body.products[0].id);
    await expect(name).toHaveText(apiProductName);
    await expect(price).toHaveText(apiProductPrice);
});