import {test as base, expect} from '@playwright/test';
import { ProductsPage } from '../pages/productsPage';
import { LoginPage } from '../pages/loginPage';


export const test = base.extend ({
    productsPage: async ({page}, use) =>
    {
        const productsPage = new ProductsPage(page);
        await use(productsPage);
    },
    loginPage: async ({page}, use) =>
     {
        const loginPage = new LoginPage(page);
        await use(loginPage);
     }
}) ;
export {expect};
