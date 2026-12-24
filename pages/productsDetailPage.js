export class ProductsDetailPage
{
    constructor(page)
    {
        this.page = page;
        this.productName = page.locator('.product-information h2');
        this.quantity = page.locator('#quantity');
        this.addToCartBtn = page.getByRole('button', {name: 'Add to cart'});
    
    }
     
     async addToCart(quantity)
     {
        await this.quantity.fill(String(quantity));
        await this.addToCartBtn.click();
     }

}