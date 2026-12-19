const { test, expect } = require('@playwright/test');

test('full user flow: create and delete a todo across UI, API, and DB', async ({ page }) => {
  await page.goto('/');

  // Add a todo
  await page.getByPlaceholder('New task...').fill('Verify E2E Pipeline');
  await page.getByRole('button', { name: 'Add' }).click();

  // Verify it persists across page reload (confirms Postgres write)
  await page.reload();
  const item = page.getByText('Verify E2E Pipeline');
  await expect(item).toBeVisible();

  // Delete the todo
  await page.getByRole('button', { name: 'X' }).first().click();
  await expect(item).not.toBeVisible();
});
