import {test as base, expect} from '@playwright/test'
import { LoginPage } from '../pages/LoginPage'
import { ShopPage } from '../pages/ShopPage'
import { Page } from '@playwright/test'

type FrameworkFixtures = {
    loginpage : LoginPage
    shoppage : ShopPage
    loggedInPage: Page
    autoLog: void
}

type WorkerFixtures ={
    workerData :string
}

export const test = base.extend<FrameworkFixtures, WorkerFixtures>({

        loginpage : async({page}, use) =>{
            const loginPage = new LoginPage(page)
            await use(loginPage)
        },

        shoppage : async({page}, use) =>{
            const shopPage = new ShopPage(page)
            await use(shopPage)
        },

        workerData : [async({}, use) =>{
        console.log('Worker data initialised')

        await use('Shared worker resource')
        console.log('Worker data clean up')
    }, {scope : 'worker'}],

    loggedInPage: async ({ loginpage, page }, use) => {

    await loginpage.open();

    await loginpage.login(
        process.env.APP_USERNAME!,
        process.env.APP_PASSWORD!
    );

    await loginpage.verifySuccessfulLogin();

    await use(page);
},

autoLog:[ async ({ }, use) => {
    console.log('Automatic fixture started')
    await use()
    console.log('Automatic fixture completed')
}, {auto: true}]
    
})

export{expect};