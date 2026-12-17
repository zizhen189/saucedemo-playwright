import { test, expect } from '../fixtures/test';
import { CUSTOMER } from '../data/test-data';

test.describe('Checkout', () => {
  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.goto();
  });

  test('standard user can buy two products', async ({ inventoryPage, cartPage, checkoutPage }) => {
    await inventoryPage.addToCart('Sauce Labs Backpack'); // $29.99
    await inventoryPage.addToCart('Sauce Labs Bolt T-Shirt'); // $15.99
    await inventoryPage.openCart();

    await expect(cartPage.items).toHaveCount(2);
    expect(await cartPage.itemNames.allTextContents()).toEqual(
      expect.arrayContaining(['Sauce Labs Backpack', 'Sauce Labs Bolt T-Shirt']),
    );
    await cartPage.checkout();

    await checkoutPage.fillInfo(CUSTOMER);
    await checkoutPage.continue();

    // Overview: item total is the sum of the prices, and total = item total + tax.
    await expect(checkoutPage.total).toBeVisible();
    const subtotal = await checkoutPage.amount(checkoutPage.subtotal);
    const tax = await checkoutPage.amount(checkoutPage.tax);
    const total = await checkoutPage.amount(checkoutPage.total);
    expect(subtotal).toBeCloseTo(29.99 + 15.99, 2);
    expect(total).toBeCloseTo(subtotal + tax, 2);

    await checkoutPage.finish();
    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
    await expect(inventoryPage.cartBadge).toBeHidden();
  });

  const missingFields = [
    { field: 'firstName', error: 'First Name is required' },
    { field: 'lastName', error: 'Last Name is required' },
    { field: 'postalCode', error: 'Postal Code is required' },
  ] as const;

  for (const { field, error } of missingFields) {
    test(`asks for ${field} when it is empty`, async ({ inventoryPage, cartPage, checkoutPage }) => {
      await inventoryPage.addToCart('Sauce Labs Onesie');
      await inventoryPage.openCart();
      await cartPage.checkout();

      await checkoutPage.fillInfo({ ...CUSTOMER, [field]: '' });
      await checkoutPage.continue();

      await expect(checkoutPage.error).toHaveText(`Error: ${error}`);
    });
  }
});
