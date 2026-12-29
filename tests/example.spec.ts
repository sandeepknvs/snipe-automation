import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});

test('checking title of the page', async({page})=>{
  await page.goto('https://playwright.dev/');
  await expect(page.getByText('Playwright enables reliable web automation for testing, scripting, and AI agents.')).toBeVisible();
})

test('clickiing on the get started link', async ({page})=>{
  await page.goto('https://playwright.dev/');
  await page.getByRole('link', { name: 'Get started' }).click();
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();  
})

test('checking 2nd tab', async({page})=>{
  await page.goto('https://example.com');
  await page.getByRole('link', { name: 'Login' }).click();
  await page.getByLabel('Username').fill('sandeep');
  await page.getByLabel('Password').fill('sandeep'); 
  await expect(page.getByRole('heading', { name: 'Welcome' })).toBeVisible();
})
