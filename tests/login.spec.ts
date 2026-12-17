import { test, expect } from '../fixtures/test';
import { USERS, PASSWORD } from '../data/test-data';

// These tests are about logging in, so start without the saved session.
test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('standard user can log in', async ({ page, loginPage, inventoryPage }) => {
    await loginPage.login(USERS.standard, PASSWORD);

    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(inventoryPage.title).toHaveText('Products');
  });

  test('locked-out user is refused', async ({ page, loginPage }) => {
    await loginPage.login(USERS.lockedOut, PASSWORD);

    await expect(loginPage.error).toHaveText('Epic sadface: Sorry, this user has been locked out.');
    await expect(page).not.toHaveURL(/inventory/);
  });

  const invalidLogins = [
    {
      case: 'wrong password',
      username: USERS.standard,
      password: 'not_the_password',
      error: 'Username and password do not match any user in this service',
    },
    { case: 'empty username', username: '', password: PASSWORD, error: 'Username is required' },
    { case: 'empty password', username: USERS.standard, password: '', error: 'Password is required' },
  ];

  for (const { case: name, username, password, error } of invalidLogins) {
    test(`shows an error for ${name}`, async ({ loginPage }) => {
      await loginPage.login(username, password);
      await expect(loginPage.error).toContainText(error);
    });
  }

  test('inventory page is not reachable without logging in', async ({ page, loginPage }) => {
    await page.goto('/inventory.html');

    await expect(loginPage.loginButton).toBeVisible();
    await expect(loginPage.error).toContainText(
      "You can only access '/inventory.html' when you are logged in.",
    );
  });
});
