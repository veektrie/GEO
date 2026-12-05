# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: navigation.spec.ts >> Navigation & Command Palette >> Cmd+K palette searches and navigates
- Location: e2e\navigation.spec.ts:64:7

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /.*\/admin\/graph/
Received string:  "http://localhost:3000/admin/monitor"

Call log:
  - Expect "toHaveURL" with timeout 15000ms
    12 × unexpected value "http://localhost:3000/admin/monitor"

```

```yaml
- complementary:
  - img "Strata"
  - text: ADMIN
  - navigation:
    - text: MISSION CONTROL
    - link "◈ Intelligence Monitor":
      - /url: /admin/monitor
    - link "⬡ Tenant Control":
      - /url: /admin/tenants
    - link "⬢ Graph Auditor":
      - /url: /admin/graph
    - link "◎ Tone Engine":
      - /url: /admin/tones
    - link "⬟ Infrastructure":
      - /url: /admin/infrastructure
    - link "◉ Recruitment":
      - /url: /admin/recruitment
    - link "✉ Waitlist Inbox":
      - /url: /admin/waitlist
  - text: ENGINE LIVE
  - link "← User Dashboard":
    - /url: /dashboard
- banner:
  - button "Toggle sidebar": ◁
  - text: STRATA / ADMIN / MONITOR 08:44:05 UTC+1
- text: Intelligence Monitor GLOBAL NETWORK · ALL TENANTS · LIVE 08:44:17
- button "⛔ EMERGENCY STOP"
- text: Tokens (24h) … all providers combined API Spend (24h) … estimated cost USD Published (24h) … articles deployed Deploy Success … 0 total pushes Orphan Nodes … unlinked entities Active Workers 0 Celery cluster ◈ Token Burn Timeline (24h) 1h buckets · all providers
- application
- text: groq gemini mistral openai ◉ Live Activity Feed
- button "⏸ PAUSE"
- text: Waiting for engine events… Run a pipeline task to see live data ⬡ Model Distribution No token data yet. Run the engine to populate. $ Cumulative Cost Forecast EXPENDITURE SECURE PROJECTED 30d SPEND $3.60 Daily Burn $0.1200/d Monthly Cap $10.00
- img: "Day 1 Day 30 CAP LIMIT: $10.00"
- text: "💡 Optimization Available: Offloading non-critical tasks to Groq / Llama 3 saves up to $2.88/mo with negligible degradation. ⬢ Network Success Rates"
- img: 100%
- text: DEPLOYMENT SUCCESS
- img: 88%
- text: TRIANGULATION PASS
- img: "0"
- text: ARTICLES (24H)
- alert
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test.describe('Navigation & Command Palette', () => {
  4  |   test.use({
  5  |     // Set a dummy cookie to bypass the Next.js middleware
  6  |     // Note: This requires the middleware to just check for 'sb-.*-auth-token'
  7  |     storageState: {
  8  |       cookies: [
  9  |         {
  10 |           name: 'sb-dummy-auth-token',
  11 |           value: 'dummy-token',
  12 |           domain: 'localhost',
  13 |           path: '/',
  14 |           expires: -1,
  15 |           httpOnly: false,
  16 |           secure: false,
  17 |           sameSite: 'Lax',
  18 |         }
  19 |       ],
  20 |       origins: []
  21 |     }
  22 |   });
  23 | 
  24 |   test.beforeEach(async ({ page }) => {
  25 |     // 1. Intercept Supabase Auth & REST calls to simulate a valid admin session
  26 |     await page.route('**/auth/v1/user', route => route.fulfill({
  27 |       status: 200,
  28 |       json: { id: 'mock-user-id', role: 'authenticated' }
  29 |     }));
  30 |     await page.route('**/rest/v1/users*', route => route.fulfill({
  31 |       status: 200,
  32 |       json: { role: 'admin' }
  33 |     }));
  34 | 
  35 |     // 2. Inject localStorage state for Supabase Client before page loads
  36 |     await page.addInitScript(() => {
  37 |       const mockSession = JSON.stringify({
  38 |         access_token: 'mock-token',
  39 |         refresh_token: 'mock-refresh',
  40 |         expires_at: Math.floor(Date.now() / 1000) + 3600,
  41 |         expires_in: 3600,
  42 |         token_type: 'bearer',
  43 |         user: { id: 'mock-user-id', role: 'authenticated', aud: 'authenticated' }
  44 |       });
  45 |       
  46 |       // Set a generic fallback
  47 |       window.localStorage.setItem('sb-dummy-auth-token', mockSession);
  48 | 
  49 |       // Override getItem to guarantee the mock session is returned regardless of the project ID in the env vars
  50 |       const originalGetItem = window.localStorage.getItem;
  51 |       window.localStorage.getItem = function(key) {
  52 |         if (key && key.startsWith('sb-') && key.endsWith('-auth-token')) {
  53 |           return mockSession;
  54 |         }
  55 |         return originalGetItem.call(this, key);
  56 |       };
  57 |     });
  58 | 
  59 |     // Capture browser console logs and errors in Node terminal
  60 |     page.on('console', msg => console.log(`BROWSER CONSOLE: [${msg.type()}] ${msg.text()}`));
  61 |     page.on('pageerror', err => console.log(`BROWSER ERROR: ${err.message}`));
  62 |   });
  63 | 
  64 |   test('Cmd+K palette searches and navigates', async ({ page }) => {
  65 |     // Navigate to admin root (will bypass middleware due to mock cookie)
  66 |     await page.goto('/admin/monitor');
  67 |     
  68 |     // Ensure page loaded
  69 |     await expect(page.locator('text=Intelligence Monitor').first()).toBeVisible();
  70 | 
  71 |     // Focus the page and wait for Fast Refresh compilation/hot-reload to fully settle down
  72 |     await page.locator('body').click();
  73 |     await page.waitForTimeout(6000);
  74 | 
  75 |     // Trigger Command Palette (Ctrl+k for Windows/Linux, Meta+k for Mac)
  76 |     // Using lowercase 'k' because the component explicitly checks `e.key === 'k'`
  77 |     await page.keyboard.press('Control+k');
  78 |     
  79 |     // The palette should appear
  80 |     const searchInput = page.locator('input[placeholder*="search"]');
  81 |     await expect(searchInput).toBeVisible();
  82 |     
  83 |     // Type 'Graph'
  84 |     await searchInput.fill('Graph');
  85 |     
  86 |     // Click the result instead of ArrowDown/Enter because the palette only uses onClick
  87 |     await page.locator('text=Go to Knowledge Graph Auditor').click();
  88 |     
  89 |     // Should navigate to /admin/graph
> 90 |     await expect(page).toHaveURL(/.*\/admin\/graph/, { timeout: 15000 });
     |                        ^ Error: expect(page).toHaveURL(expected) failed
  91 |     
  92 |     // The graph auditor UI should be visible
  93 |     await expect(page.locator('text=Knowledge Graph Auditor').first()).toBeVisible({ timeout: 15000 });
  94 |   });
  95 | });
  96 | 
```