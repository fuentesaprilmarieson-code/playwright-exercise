import { test, expect } from '@playwright/test';

test('web-registration.dev', async ({ page }) => {
  await page.goto('https://www.automationexercise.com/');
  await expect(page.getByRole('heading', { name: 'AutomationExercise' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Full-Fledged practice website for Automation Engineers' })).toBeVisible();
});


