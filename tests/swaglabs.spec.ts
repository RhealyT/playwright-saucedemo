import { test, expect } from '@playwright/test';

test.describe('Swag Labs UI Flow', () => {

  const username = 'standard_user';
  const password = 'secret_sauce';

  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
  });

  test('Unhappy path - login with invalid credentials', async ({ page }) => {
    await page.fill('[data-test="username"]', 'invalid_user');
    await page.fill('[data-test="password"]', 'wrong_password');
    await page.click('[data-test="login-button"]');

    const errorMessage = page.locator('[data-test="error"]');
    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toContainText('Username and password do not match');
  });

  test('Happy path - login, add items, checkout successfully', async ({ page }) => {
    // Login
    await page.fill('[data-test="username"]', username);
    await page.fill('[data-test="password"]', password);
    await page.click('[data-test="login-button"]');

    // Assert successful login
    await expect(page).toHaveURL(/inventory/);
    await expect(page.locator('.title')).toHaveText('Products');

    // Add products to cart
    await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
    await page.click('[data-test="add-to-cart-sauce-labs-bike-light"]');

    // Verify cart badge
    const cartBadge = page.locator('.shopping_cart_badge');
    await expect(cartBadge).toHaveText('2');

    // Open cart
    await page.click('.shopping_cart_link');
    await expect(page).toHaveURL(/cart/);

    // Verify cart items
    await expect(page.locator('.cart_item')).toHaveCount(2);

    // Checkout
    await page.click('[data-test="checkout"]');
    await expect(page).toHaveURL(/checkout-step-one/);

    // Fill checkout information
    await page.fill('[data-test="firstName"]', 'John');
    await page.fill('[data-test="lastName"]', 'Doe');
    await page.fill('[data-test="postalCode"]', '12345');
    await page.click('[data-test="continue"]');

    // Verify checkout overview
    await expect(page.locator('.title')).toHaveText('Checkout: Overview');

    // Finish purchase
    await page.click('[data-test="finish"]');

    // Verify completion
    await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
  });

  test('Unhappy path - checkout without required information', async ({ page }) => {
    // Login
    await page.fill('[data-test="username"]', username);
    await page.fill('[data-test="password"]', password);
    await page.click('[data-test="login-button"]');

    // Add item
    await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');

    // Go to checkout
    await page.click('.shopping_cart_link');
    await page.click('[data-test="checkout"]');

    // Leave fields empty
    await page.click('[data-test="continue"]');

    // Assert validation error
    const errorMessage = page.locator('[data-test="error"]');
    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toContainText('First Name is required');
  });

});
