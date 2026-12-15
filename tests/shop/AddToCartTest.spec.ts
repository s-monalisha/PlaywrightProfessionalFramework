import {test, expect} from '../../fixtures/fixtures'

test('Add products to cart and verify', async({loginpage,shoppage}) =>{
    await loginpage.open()
    await loginpage.login('rahulshettyacademy', 'Learning@830$3mK2')
    await loginpage.verifySuccessfulLogin()
    await shoppage.addProductToCart('iphone X')
    await shoppage.addProductToCart('Samsung Note 8')
    await shoppage.verifyCartCount(2)
    await shoppage.goToCheckOut()
    await shoppage.verifyProductinCart('iphone X')
    await shoppage.verifyProductinCart('Samsung Note 8')


})