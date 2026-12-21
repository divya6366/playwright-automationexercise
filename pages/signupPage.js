export class SignupPage
{
    constructor(page)
    {
        this.page = page;
        this.nameInput = page.getByTestId("signup-name");
        this.emailInput = page.getByTestId("signup-email");
        this.signupBtn = page.getByTestId("signup-button");

    }
    async goto()
    {
        await this.page.goto('/login');
    }

    async signup(name, email)
    {
        await this.nameInput.fill(name);
        await this.emailInput.fill(email);
        await this.signupBtn.click();

    }
}



