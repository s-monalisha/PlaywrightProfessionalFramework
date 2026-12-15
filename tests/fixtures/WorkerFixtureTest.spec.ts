import{test, expect } from '../../fixtures/fixtures'

test('Worker Fixture Test1', async({workerData})=>{
    console.log('Test 1: ',workerData)
    expect(workerData).toBe('Shared worker resource')
})

test('Worker Fixture Test2', async({workerData})=>{
    console.log('Test 2: ',workerData)
    expect(workerData).toBe('Shared worker resource')
})

test('Worker Fixture Test3', async({workerData})=>{
    console.log('Test 3: ',workerData)
    expect(workerData).toBe('Shared worker resource')
})