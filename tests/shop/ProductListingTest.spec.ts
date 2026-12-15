import { test, expect } from '../../fixtures/fixtures';

test('verify shop page displayed products', async({loginpage,shoppage}) =>{
    await loginpage.open()
    await loginpage.login('rahulshettyacademy', 'Learning@830$3mK2')
    await loginpage.verifySuccessfulLogin()
    await shoppage.verifyProductDetails()
    const productCount = await shoppage.getProductCount()
    console.log(`Total products displayed: ${productCount}`)
    expect(productCount).toBeGreaterThan(0)

    // const productNames = await shoppage.getProductName()
    const productNames = (await shoppage.getProductName()).map(name => name.trim())
    console.log(`Product names: ${productNames}`)
    expect(productNames.length).toBeGreaterThan(0)

    await shoppage.verifyProductsexit('iphone X')

    expect(productNames).toEqual(expect.arrayContaining(['iphone X','Samsung Note 8','Nokia Edge','Blackberry']))

})