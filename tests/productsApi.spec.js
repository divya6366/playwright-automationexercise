import {test, expect} from '@playwright/test';

test('Fetch products list @smoke', async ({request}) => 
{
    const response = await request.get('/api/productsList');
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.responseCode).toBe(200);
    expect(body.products.length).toBeGreaterThan(0);
    expect(body.products[0].name).toBe('Blue Top');

});

test('Search products', async ({request}) => 
{
   const response = await request.post('/api/searchProduct', {form: { search_product: 'top'}});
   expect(response.status()).toBe(200);
   const body = await response.json();
   expect(body.responseCode).toBe(200);
   expect(body.products.length).toBeGreaterThan(0);

});

test('Search without a search word', async ({ request }) => {
    const response = await request.post('/api/searchProduct');   // no form (negative test)
    const body = await response.json();
    expect(body.responseCode).toBe(400);
    expect(body.message).toBe('Bad request, search_product parameter is missing in POST request.');


});