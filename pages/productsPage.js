export class ProductsPage
{
    constructor(page)
    {
        this.page = page;
        this.productCards = page.locator('.product-image-wrapper');
        this.continueShopping = page.getByRole('button', {name:'Continue Shopping'});
        
        
    }
    
        async goto()
        {
            await this.page.goto("/products");
        }

        async addProductToCart(productName)
        {
            const card = this.productCards.filter({hasText: productName});
            await card.hover();
            await card.locator('.product-overlay .add-to-cart').click();
            await this.continueShopping.click();
        }
    
}