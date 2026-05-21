import { test, expect } from '@playwright/test';

test.describe('Auth Guard & Login Flow', () => {
  test('redirects unauthenticated users to /login', async ({ page }) => {
    // Attempting to access an admin route
    await page.goto('/admin');
    // The middleware should intercept and redirect to /login
    await expect(page).toHaveURL(/.*\/login/);
  });

  test('shows error on invalid credentials', async ({ page }) => {
    // Mock Supabase Auth to always return 400 Invalid login credentials
    await page.route('**/auth/v1/token?grant_type=password', route => route.fulfill({
      status: 400,
      json: { error: 'invalid_grant', error_description: 'Invalid login credentials' }
    }));

    await page.goto('/login?bypass=true');
    
    // Fill the login form
    await page.fill('input[type="email"]', 'fake@strata.ai');
    await page.fill('input[type="password"]', 'wrongpassword');
    // The login button is a button without type submit in the custom UI, let's just click text "Sign In"
    await page.click('button:has-text("Sign In")');

    // Supabase will return "Invalid login credentials"
    const errorLocator = page.locator('text=Invalid login credentials');
    await expect(errorLocator).toBeVisible({ timeout: 5000 });
  });
});
