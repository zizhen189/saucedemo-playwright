import { test, expect } from '../fixtures/test';

test.describe('Inventory', () => {
  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.goto();
  });

  test('lists all 6 products', async ({ inventoryPage }) => {
    await expect(inventoryPage.items).toHaveCount(6);
  });

  test('sorts by price, low to high', async ({ inventoryPage }) => {
    const before = await inventoryPage.getPrices();
    await inventoryPage.sortBy('lohi');

    const expected = [...before].sort((a, b) => a - b);
    await expect.poll(() => inventoryPage.getPrices()).toEqual(expected);
  });

  test('sorts by price, high to low', async ({ inventoryPage }) => {
    const before = await inventoryPage.getPrices();
    await inventoryPage.sortBy('hilo');

    const expected = [...before].sort((a, b) => b - a);
    await expect.poll(() => inventoryPage.getPrices()).toEqual(expected);
  });

  test('sorts by name, Z to A', async ({ inventoryPage }) => {
    const before = await inventoryPage.getNames();
    await inventoryPage.sortBy('za');

    const expected = [...before].sort((a, b) => b.localeCompare(a));
    await expect.poll(() => inventoryPage.getNames()).toEqual(expected);
  });

  test('cart badge follows add and remove', async ({ inventoryPage }) => {
    await expect(inventoryPage.cartBadge).toBeHidden();

    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.addToCart('Sauce Labs Bike Light');
    await expect(inventoryPage.cartBadge).toHaveText('2');

    await inventoryPage.removeFromCart('Sauce Labs Backpack');
    await expect(inventoryPage.cartBadge).toHaveText('1');
  });
});
