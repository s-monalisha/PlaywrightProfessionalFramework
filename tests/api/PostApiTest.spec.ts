import {test, expect} from '../../fixtures/fixtures'

test('Verify POST API request', async ({ request }) => {
    const response  = await request.post('https://jsonplaceholder.typicode.com/posts', {
        data: {
            title: 'Playwright API Testing',
            body: 'Learning Post api request',
            userId: 1
        }
    })

    expect(response.status()).toBe(201)

    const responseBody = await response.json()
    expect(responseBody.title).toBe('Playwright API Testing')
    expect(responseBody.body).toBe('Learning Post api request')
    expect(responseBody.userId).toBe(1)

    console.log(responseBody)
})