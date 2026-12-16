import { test, expect } from '@playwright/test';

// Test 1: Mock successful API response
test('Mock API response using Playwright', async ({ page }) => {

    await page.route('https://jsonplaceholder.typicode.com/posts/1', async route => {
        await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify({
                userId: 1,
                id: 1,
                title: 'Mocked API response',
                body: 'This response is from Playwright'
            })
        });
    });

    await page.goto('https://jsonplaceholder.typicode.com/posts/1');

    await expect(page.locator('body')).toContainText('Mocked API response');
});

// Test 2: Mock 404 error response
test('Mock API error response - 404', async ({ page }) => {

    await page.route('https://jsonplaceholder.typicode.com/posts/999', async route => {
        await route.fulfill({
            status: 404,
            contentType: 'application/json',
            body: JSON.stringify({
                error: 'Post not found'
            })
        });
    });

    const response = await page.goto('https://jsonplaceholder.typicode.com/posts/999');

    expect(response?.status()).toBe(404);

    await expect(page.locator('body')).toContainText('Post not found');
});

test('Mock API error response - 500', async ({ page }) => {

    await page.route('https://jsonplaceholder.typicode.com/posts/500', async route => {
        await route.fulfill({
            status: 500,
            contentType: 'application/json',
            body: JSON.stringify({
                error: 'Internal Server Error'
            })
        });
    });

    const response = await page.goto('https://jsonplaceholder.typicode.com/posts/500');

    expect(response?.status()).toBe(500);

    await expect(page.locator('body')).toContainText('Internal Server Error');
});


test('Modify actual API response using route.fetch', async ({ page }) => {

    await page.route('https://jsonplaceholder.typicode.com/posts/1', async route => {

        // Request an uncompressed response from the server
        const response = await route.fetch({
            headers: {
                ...route.request().headers(),
                'accept-encoding': 'identity'
            }
        });

        const postData = await response.json();

        postData.title = 'Modified by Playwright';

        await route.fulfill({
            response,
            json: postData
        });
    });

    await page.goto('https://jsonplaceholder.typicode.com/posts/1');

    await expect(page.locator('body')).toContainText('Modified by Playwright');
});


test('Block API request using route.abort', async ({ page }) => {

    await page.route('https://jsonplaceholder.typicode.com/posts/1', async route => {
        await route.abort();
    });

    const requestFailed = page.waitForEvent('requestfailed');

    await page.goto('https://jsonplaceholder.typicode.com/posts/1')
        .catch(() => {});

    await requestFailed;

    console.log('API request successfully blocked');
});

test('Continue API request to actual server', async ({ page }) => {

    await page.route('https://jsonplaceholder.typicode.com/posts/1', async route => {
        await route.continue();
    });

    const response = await page.goto(
        'https://jsonplaceholder.typicode.com/posts/1'
    );

    expect(response?.status()).toBe(200);

    await expect(page.locator('body')).toContainText(
        'sunt aut facere'
    );
});