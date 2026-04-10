import { test, expect } from '@playwright/test';

test('Verify successful login', async ({ page }) => {

  await page.goto('https://practicetestautomation.com/practice-test-login/');

  await page.fill('#username', 'student');

  await page.fill('#password', 'Password123');  //  fixed added await

  await page.click('#submit');

  // removed hard wait

  const successMessage = page.locator('.post-title'); //correct locator

  await expect(successMessage).toBeVisible(); // added await

});