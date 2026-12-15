import {test, expect} from '../../fixtures/fixtures'
// import { loginData } from '../../test-data/loginData';
import loginData from '../../test-data/loginData.json';

test.describe('Login Scenarios', () => {
    test.beforeEach(async ({ loginpage }) => {
        await loginpage.open()
    })

test('login with valid credentials @smoke', async({loginpage}, testInfo) => {
    // await loginpage.login('rahulshettyacademy', 'Learning@830$3mK2')
    console.log(`Current retry count ${testInfo.retry}`)
    await loginpage.login(process.env.APP_USERNAME!, process.env.APP_PASSWORD!)
    await loginpage.verifySuccessfulLogin()
})

test('login with wrong password @regression', async({loginpage}) =>{
    await loginpage.login('rahulshettyacademy', 'rahulshettyacademy32')
    await loginpage.verifyLoginError('Incorrect')
})

test('login with no value @regression', async({loginpage}) =>{
    await loginpage.login('','')
    await loginpage.verifyLoginError('Empty username/password.')
})

/* test('Data driven login test @regression', async ({loginpage}) =>{
        for(const data of loginData){
            await loginpage.open()
            await loginpage.login(data.username, data.password)

            if(data.expectedResult === 'success'){
                await loginpage.verifySuccessfulLogin()
            }
            else{
                await loginpage.verifyLoginError('Incorrect')
            }
        }
}) */

        // Data driven login test using for each as it define 3 different tests for each data set
        loginData.forEach((data) => {
            test(`login with ${data.username} - ${data.password}@data-driven`, async ({loginpage}) => {
                await loginpage.login(data.username, data.password)

                if(data.expectedResult === 'success'){
                    await loginpage.verifySuccessfulLogin()
                }
                else{
                    await loginpage.verifyLoginError('Incorrect')
                }
            })
        })

})
