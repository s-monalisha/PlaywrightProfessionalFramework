type LoginData = {
    username : string,
    password : string,
    expectedResult : 'success' | 'failure'
}

export const loginData: LoginData[] = [
    {
        username : 'rahulshettyacademy',
        password : 'Learning@830$3mK2',
        expectedResult : 'success'
    },
    {
        username : 'wronguname',
        password : 'Learning@830$3mK2',
        expectedResult : 'failure'
    },
    {
        username : 'rahulshettyacademy',
        password : 'wrongpassword',
        expectedResult : 'failure'
    }
]