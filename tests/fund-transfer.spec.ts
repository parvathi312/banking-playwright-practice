import { test, expect } from '@playwright/test';
test.beforeEach(async ({ page }) => { await page.goto('/'); });

test('successful transfer updates balance and history', async ({ page }) => {
  await page.getByLabel('Beneficiary').selectOption('alex');
  await page.getByLabel('Amount (USD)').fill('100');
  await page.getByRole('button', { name: 'Transfer' }).click();
  await expect(page.getByRole('status')).toContainText('Transfer successful: $100.00');
  await expect(page.getByTestId('balance')).toHaveText('$900.00');
  await expect(page.locator('#history li')).toHaveCount(1);
});

test('insufficient balance blocks transfer', async ({ page }) => {
  await page.getByLabel('Beneficiary').selectOption('sam');
  await page.getByLabel('Amount (USD)').fill('1500');
  await page.getByRole('button', { name: 'Transfer' }).click();
  await expect(page.getByRole('status')).toHaveText('Insufficient balance.');
  await expect(page.getByTestId('balance')).toHaveText('$1,000.00');
});

test('beneficiary is required', async ({ page }) => {
  await page.getByLabel('Amount (USD)').fill('25');
  await page.getByRole('button', { name: 'Transfer' }).click();
  await expect(page.getByRole('status')).toHaveText('Please select a beneficiary.');
});

test('amount must be greater than zero', async ({ page }) => {
  await page.goto('/');

  await page.getByLabel('Beneficiary').selectOption('alex');

  const amountField = page.getByLabel('Amount (USD)');
  await amountField.fill('0');

  // Check that zero is rejected by HTML validation
  const isValid = await amountField.evaluate(
    (element: HTMLInputElement) => element.checkValidity()
  );

  expect(isValid).toBe(false);

  // Verify that the balance remains unchanged
  await expect(page.getByTestId('balance')).toHaveText('$1,000.00');
});

test('minimum transfer amount of one cent', async ({ page }) => {
  await page.goto('/');

  await page.getByLabel('Beneficiary').selectOption('alex');
  await page.getByLabel('Amount (USD)').fill('0.01');

  await page.getByRole('button', { name: 'Transfer' }).click();

  await expect(page.getByRole('status'))
    .toContainText('Transfer successful');

  await expect(page.getByTestId('balance'))
    .toHaveText('$999.99');
});