export class CartModal
{
    constructor(page)
    {
        this.page = page;
        this.continueShoppingBtn = page.getByRole('button', {name:'Continue Shopping'});
    }

    async continueShopping() 
    {
        await this.continueShoppingBtn.click();
    }
}