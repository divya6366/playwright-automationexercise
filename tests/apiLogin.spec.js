import {test, expect} from '@playwright/test';
import {LoginPage} from '../pages/loginPage';
import loginData from '../data/loginData.json';

test('User created by API can login @smoke', async ({page, request}) => 
{
    const user = {name: 'Test User', email: `testuser${Date.now()}@example.com`, password: 'test1234'};

    //create user
    const createResponse = await request.post('api/createAccount', {form: {...user, title: 'Mrs', birth_date: '10', birth_month: '5', birth_year: '1995',
            firstname: 'Test', lastname: 'User', company: 'Test Co',
            address1: 'Street 1', address2: 'Area 2', country: 'India',
            zipcode: '122001', state: 'Haryana', city: 'Gurgaon',
            mobile_number: '9999999999'}});

            const createBody = await createResponse.json();
            expect(createBody.responseCode).toBe(201);

         //   2. log in on the website
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login(user.email, user.password);
        await expect(page.getByText(`${loginData.loggedInText} ${user.name}`)).toBeVisible();
       

         const deleteResponse = await request.delete('api/deleteAccount', { 
            form: { email: user.email, password: user.password}});

            const deleteBody = await deleteResponse.json();
            expect(deleteBody.responseCode).toBe(200);
         
});