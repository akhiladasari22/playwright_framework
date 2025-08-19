import { test, expect } from '@playwright/test';
import { logincredPage } from '../pages/logincred.spec.js';

test('has title', async ({ page }) => {
  const loginPage = new logincredPage(page);
  await loginPage.goto();
  await expect(page).toHaveTitle("Register");
  await loginPage.fillForm('Akhila', 'Dasari', 'akhila.dasari@example.com', '1234567890');
  await expect(page).toHaveURL("https://demo.automationtesting.in/Register.html");
  await loginPage.submit();
});