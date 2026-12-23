export class SignupPage
{
    constructor(page)
    {
        this.page = page;
        this.nameInput = page.getByTestId("signup-name");
        this.emailInput = page.getByTestId("signup-email");
        this.signupBtn = page.getByTestId("signup-button");
        this.mrsRadio = page.locator('#uniform-id_gender2');
        this.name = page.getByTestId("name");
        this.email = page.getByTestId("email");
        this.password = page.getByTestId("password");
        this.daysDropdown = page.getByTestId("days");
        this.monthsDropdown = page.getByTestId("months");
        this.yearDropdown = page.getByTestId("years");
        this.firstName = page.getByTestId("first_name");
        this.lastName = page.getByTestId("last_name");
        this.address = page.getByTestId("address");
        this.state = page.getByTestId("state");
        this.city = page.getByTestId("city");
        this.zipcode = page.getByTestId("zipcode");
        this.mobileNumber = page.getByTestId("mobile_number");
        this.createAccount = page.getByTestId("create-account");
        this.country = page.getByTestId("country");
        this.accountInfoHeading = page.getByRole('heading', {name:'Enter Account Information'});
        this.accountCreatedMessage = page.getByRole('heading', {name:'Account Created!'});
        this.continueBtn = page.getByTestId("continue-button");
        this.deleteAccountLink = page.getByRole('link', {name:'Delete Account'});
        this.accountDeletedMsg = page.getByRole('heading', {name:'Account Deleted!'});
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
    async accountdetails(accountDetails)
    {
     await this.mrsRadio.click();
     await this.password.fill(accountDetails.password);
     await this.daysDropdown.selectOption(accountDetails.days);
     await this.monthsDropdown.selectOption(accountDetails.months);
     await this.yearDropdown.selectOption(accountDetails.year);
     await this.firstName.fill(accountDetails.firstName);
     await this.lastName.fill(accountDetails.lastName);
     await this.address.fill(accountDetails.address);
     await this.country.selectOption(accountDetails.country);
     await this.state.fill(accountDetails.state);
     await this.city.fill(accountDetails.city);
     await this.zipcode.fill(accountDetails.zipcode);
     await this.mobileNumber.fill(accountDetails.mobileNumber);
     await this.createAccount.click();
     
    }

    async deleteAccount()
    {
        await this.continueBtn.click();
        await this.deleteAccountLink.click();
    }
}



