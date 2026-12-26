export class CartPage
{
    constructor(page)
    {
        this.page = page;
        this.rows = page.locator('#cart_info_table tbody tr');
    }

    async goto()
    {
        await this.page.goto('/view_cart');
    }

    toNumber(text)
    {
        return Number(text.replace(/\D/g, ''));
    }

    async getRowDetails(index)
    {
        const row = this.rows.nth(index);
        return{
            productName: await row.locator('.cart_description h4').innerText(),
            price: this.toNumber(await row.locator('.cart_price').innerText()),
            quantity: this.toNumber(await row.locator('.cart_quantity').innerText()),
            total: this.toNumber(await row.locator('.cart_total_price').innerText()),

        };
    }

}