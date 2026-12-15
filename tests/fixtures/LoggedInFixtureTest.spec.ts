import { test, expect } from '../../fixtures/fixtures';

test('Verify logged-in fixture', async ({ loggedInPage }) => {

    await expect(loggedInPage).toHaveURL(/angularpractice\/shop/);

    console.log('Logged-in fixture executed successfully');
});