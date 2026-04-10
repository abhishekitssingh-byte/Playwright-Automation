const { test, expect } = require('@playwright/test');

test('Handle dynamic loading - Hello World', async ({ page }) => {

  await page.goto('https://the-internet.herokuapp.com/dynamic_loading/1');

  await page.locator('#start button').click();

  await page.locator('#loading').waitFor({ state: 'hidden' });

  const text = page.locator('#finish h4');

  await expect(text).toBeVisible();

  await expect(text).toHaveText('Hello World!');

});