import{test, expect} from '../../fixtures/fixtures'

test('Verify DELETE API request', async({request}) =>{
    const response =  await request.delete('https://jsonplaceholder.typicode.com/posts/1')

    expect(response.status()).toBe(200)
    expect(response.ok()).toBeTruthy()

    console.log('Delete response status:', response.status())

    const getResponse = await request.get('https://jsonplaceholder.typicode.com/posts/1')
    console.log('Get status after delete:', getResponse.status())
    console.log('Get response: ' , await getResponse.json())

})