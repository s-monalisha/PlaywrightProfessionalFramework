import {test, expect} from '../../fixtures/fixtures'

test('verify Login page displayed successfully', async ({loginpage}) =>{
    await loginpage.open()
    await expect(loginpage.username).toBeVisible()
    await expect(loginpage.password).toBeVisible()
    await expect(loginpage.signInButton).toBeVisible()

}) 

