import{test, expect} from '../../fixtures/fixtures'

test('Verify PUT API request', async({request}) =>{
    const response =  await request.put('https://jsonplaceholder.typicode.com/posts/1', {
        data: {
            id: 1,
            title: 'Updated Playwright put API ',
            body: 'Learning put api request',
            userId: 1
        }
    })

    expect(response.status()).toBe(200)

    const responseBody = await response.json()
    expect(responseBody.title).toBe('Updated Playwright put API ')
    expect(responseBody.body).toBe('Learning put api request')
    expect(responseBody.userId).toBe(1)

    console.log(responseBody)
})