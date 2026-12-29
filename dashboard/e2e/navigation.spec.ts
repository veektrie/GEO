import { test, expect } from '@playwright/test';

test.describe('Navigation & Command Palette', () => {
  test.use({
    // Set a dummy cookie to bypass the Next.js middleware
    // Note: This requires the middleware to just check for 'sb-.*-auth-token'
    storageState: {
      cookies: [
        {
          name: 'sb-dummy-auth-token',
          value: 'dummy-token',
          domain: 'localhost',
          path: '/',
          expires: -1,
          httpOnly: false,
          secure: false,
          sameSite: 'Lax',
        }
      ],
      origins: []
    }
  });

  test.beforeEach(async ({ page }) => {
    // 1. Intercept Supabase Auth & REST calls to simulate a valid admin session
    await page.route('**/auth/v1/user', route => route.fulfill({
      status: 200,
      json: { id: 'mock-user-id', role: 'authenticated' }
    }));
    await page.route('**/rest/v1/users*', route => route.fulfill({
      status: 200,
      json: { role: 'admin' }
    }));

    // 2. Inject localStorage state for Supabase Client before page loads
    await page.addInitScript(() => {
      const mockSession = JSON.stringify({
        access_token: 'mock-token',
        refresh_token: 'mock-refresh',
        expires_at: Math.floor(Date.now() / 1000) + 3600,
        expires_in: 3600,
        token_type: 'bearer',
        user: { id: 'mock-user-id', role: 'authenticated', aud: 'authenticated' }
      });
      
      // Set a generic fallback
      window.localStorage.setItem('sb-dummy-auth-token', mockSession);

      // Override getItem to guarantee the mock session is returned regardless of the project ID in the env vars
      const originalGetItem = window.localStorage.getItem;
      window.localStorage.getItem = function(key) {
        if (key && key.startsWith('sb-') && key.endsWith('-auth-token')) {
          return mockSession;
        }
        return originalGetItem.call(this, key);
      };
    });

    // Capture browser console logs and errors in Node terminal
    page.on('console', msg => console.log(`BROWSER CONSOLE: [${msg.type()}] ${msg.text()}`));
    page.on('pageerror', err => console.log(`BROWSER ERROR: ${err.message}`));
  });

  test('Cmd+K palette searches and navigates', async ({ page }) => {
    // Dev-server cold compiles of /admin/monitor and /admin/graph can take
    // most of the default 30s test budget on CI, before any assertion runs.
    test.setTimeout(90000);
    // Navigate to admin root (will bypass middleware due to mock cookie)
    await page.goto('/admin/monitor');
    
    // Ensure page loaded
    await expect(page.locator('text=Intelligence Monitor').first()).toBeVisible();

    // Focus the page and wait for Fast Refresh compilation/hot-reload to fully settle down
    await page.locator('body').click();
    await page.waitForTimeout(6000);

    // Trigger Command Palette (Ctrl+k for Windows/Linux, Meta+k for Mac)
    // Using lowercase 'k' because the component explicitly checks `e.key === 'k'`
    await page.keyboard.press('Control+k');
    
    // The palette should appear
    const searchInput = page.locator('input[placeholder*="search"]');
    await expect(searchInput).toBeVisible();
    
    // Type 'Graph'
    await searchInput.fill('Graph');
    
    // Click the result instead of ArrowDown/Enter because the palette only uses onClick
    await page.locator('text=Go to Knowledge Graph Auditor').click();
    
    // Should navigate to /admin/graph
    await expect(page).toHaveURL(/.*\/admin\/graph/, { timeout: 30000 });

    // The graph auditor UI should be visible
    await expect(page.locator('text=Knowledge Graph Auditor').first()).toBeVisible({ timeout: 30000 });
  });
});
