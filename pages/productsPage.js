export class ProductsPage
{
    constructor(page)
    {
        this.page = page;
        this.productCards = page.locator('.product-image-wrapper');
        
    }
    
        async goto()
        {
            await this.page.goto('/products', { waitUntil: 'domcontentloaded' });
        }

        async addProductToCart(productName)
        {
            const card = this.productCards.filter({hasText: productName});
            await card.hover();
            await card.locator('.product-overlay .add-to-cart').click();
        }

        async viewProduct(productName)
        {
            const card = this.productCards.filter({hasText: productName});
            await card.getByRole('link', {name: 'View Product'}).click();
        }

        async getCardById(id)

        {
             const link = this.page.locator(`a[href="/product_details/${id}"]`);
             const card = this.productCards.filter({has: link});
             return{
                name: card.locator('.productinfo p'),
                price: card.locator('.productinfo h2')

             }
        }
    
}