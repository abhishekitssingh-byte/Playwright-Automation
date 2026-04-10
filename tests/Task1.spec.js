const { test, expect } = require('@playwright/test');

test('Login functionality validation', async ({ page }) => {

  await page.goto('https://practicetestautomation.com/practice-test-login/');

  await page.locator('#username').fill('student');

  await page.locator('#password').fill('Password123');

  await page.locator('#submit').click();

  const successMessage = page.locator('.post-title');
  await expect(successMessage).toHaveText('Logged In Successfully');

  const logoutButton = page.locator('text=Log out');
  await expect(logoutButton).toBeVisible();

});