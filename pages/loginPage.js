export class LoginPage{
    constructor(page)

    {
        this.page = page;
        this.emailInput = page.getByTestId('login-email');
        this.passwordInput = page.getByTestId('login-password');
        this.loginButton = page.getByTestId('login-button')
    }

    async goto()
    {
        await this.page.goto('/login');
    }

    async login(email, password)
    {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }
}