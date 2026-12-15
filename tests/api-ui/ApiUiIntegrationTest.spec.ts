import console from 'node:console'
import{test, expect} from '../../fixtures/fixtures'

test('Verify application through Http UI', async({request, loginpage}) =>{
    const response = await request.get('/loginpagePractise/')

    expect(response.status()).toBe(200)

    await loginpage.open()
    await expect(loginpage.username).toBeVisible()
    await expect(loginpage.password).toBeVisible()

    console.log('HTTP & UI validation successful')
})