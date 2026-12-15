import{test, expect} from '../../fixtures/fixtures'

test('Verify PATCH API request', async({request}) =>{
    const response =   await request.patch('https://jsonplaceholder.typicode.com/posts/1', {
        data: {
            title: 'Partally updated title'
        }
    })

    expect(response.status()).toBe(200)

    const responseBody = await response.json()
    expect(responseBody.title).toBe('Partally updated title')
    expect(responseBody.id).toBe(1)

    console.log(responseBody)
})