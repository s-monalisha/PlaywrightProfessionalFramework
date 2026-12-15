import { test, expect} from '../../fixtures/fixtures'

test('Verify GET API request', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1')
    expect(response.status()).toBe(200)
    expect(response.ok()).toBeTruthy()
    const responseBody = await response.json()
    expect(responseBody.userId).toBe(1)
    expect(responseBody.id).toBe(1)
    expect(responseBody.title).toBeTruthy()
    expect(responseBody.body).toBeTruthy()
    console.log(responseBody)
})