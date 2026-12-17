import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { USERS, PASSWORD, AUTH_FILE } from '../data/test-data';

// Runs once before the browser projects. Logging in through the UI here and saving
// the session means the other tests can start already logged in.
setup('log in as standard_user', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(USERS.standard, PASSWORD);
  await expect(page).toHaveURL(/\/inventory\.html$/);
  await page.context().storageState({ path: AUTH_FILE });
});
