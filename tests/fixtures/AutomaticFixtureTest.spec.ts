import{test, expect} from '../../fixtures/fixtures'

test('Verify automatic fixture execution', async({page}) =>{
    await page.goto('/loginpagePractise/')

    await expect(page).toHaveURL(/loginpagePractise/)
    console.log('Test Body executed')
})