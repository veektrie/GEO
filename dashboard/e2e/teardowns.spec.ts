import { test, expect } from '@playwright/test'
import { PRIVATE_TEARDOWNS, PUBLIC_TEARDOWNS } from '../src/data/teardowns-structured'

const BANNED_COPY =
  /paid (client )?engagement|paid client|\bKage\b|\bKenn\b|free teardown|[\u2013\u2014]/i

test.describe('Tranche 4 & 8: Teardowns, Proof Redirect, Responsive & Integrity Checks', () => {
  test('redirects /proof, /proof/case-studies, and retired case-studies routes to /teardowns with 301', async ({ request }) => {
    const retiredPaths = [
      '/proof',
      '/proof/case-studies',
      '/proof/case-studies/api-security-conquest',
      '/services/gtm-engineering/case-studies/onedosh',
      '/services/gtm-engineering/case-studies/cohorte',
      '/services/gtm-engineering/case-studies/orokii',
    ]

    for (const p of retiredPaths) {
      const res = await request.get(p, { maxRedirects: 0 })
      expect(res.status(), `Expected 301 redirect for ${p}`).toBe(301)
      expect(res.headers()['location']).toMatch(/\/teardowns\/?$/)
    }
  })

  test('renders Teardowns directly after Insights on desktop and mobile navigation', async ({ browser }) => {
    // Desktop check
    const desktopCtx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
    const desktopPage = await desktopCtx.newPage()
    await desktopPage.goto('/')

    const nav = desktopPage.getByRole('navigation', { name: 'Main Navigation' })
    const navItems = await nav.locator('button, a').allInnerTexts()
    const cleanLabels = navItems.map((s) => s.trim()).filter(Boolean)
    const insightsIdx = cleanLabels.indexOf('Insights')
    const teardownsIdx = cleanLabels.indexOf('Teardowns')
    expect(insightsIdx).toBeGreaterThan(-1)
    expect(teardownsIdx).toBe(insightsIdx + 1)

    await desktopPage.locator('nav').getByRole('link', { name: 'Teardowns', exact: true }).click()
    await expect(desktopPage).toHaveURL(/\/teardowns$/)
    await desktopCtx.close()

    // Mobile check
    const mobileCtx = await browser.newContext({ viewport: { width: 390, height: 844 } })
    const mobilePage = await mobileCtx.newPage()
    await mobilePage.goto('/')
    await mobilePage.getByRole('button', { name: 'Open menu' }).click()
    const dialog = mobilePage.getByRole('dialog', { name: 'Mobile Navigation' })
    const mobileLabels = (await dialog.locator('button.navMobileAccordionTrigger, a.navMobileAccordionTrigger, button, a').allInnerTexts())
      .map((s) => s.replace(/\s+/g, ' ').trim())
      .filter((s) => ['Services', 'The Engine', 'Pricing', 'Insights', 'Teardowns ↗'].some((k) => s.startsWith(k.replace(' ↗', ''))))
    const mInsights = mobileLabels.findIndex((s) => s.startsWith('Insights'))
    const mTeardowns = mobileLabels.findIndex((s) => s.startsWith('Teardowns'))
    expect(mInsights).toBeGreaterThan(-1)
    expect(mTeardowns).toBe(mInsights + 1)
    await mobileCtx.close()
  })

  test('renders the library with 10 named cards, a 10 / 29 ledger and 9 private rows', async ({ browser }) => {
    for (const vp of [
      { width: 1280, height: 900, name: 'desktop' },
      { width: 390, height: 844, name: 'mobile' },
    ]) {
      const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height } })
      const page = await ctx.newPage()
      const errors: string[] = []
      page.on('pageerror', (err) => errors.push(err.message))

      await page.goto('/teardowns')
      await expect(
        page.getByRole('heading', { level: 1, name: 'Pipeline leaks, named in public.' })
      ).toBeVisible()
      expect(await page.locator('main article h3').allInnerTexts()).toEqual(
        PUBLIC_TEARDOWNS.map((t) => t.companyName)
      )
      expect(await page.locator('main dl dd').allInnerTexts()).toEqual(['10', '29'])
      await expect(page.locator('#private li a')).toHaveCount(PRIVATE_TEARDOWNS.length)
      for (const t of PUBLIC_TEARDOWNS) {
        await expect(page.locator(`main article a[href="/teardowns/${t.slug}"]`)).toHaveCount(1)
      }
      await expect(page.locator('main a[href*="self-analysis"]')).toHaveCount(0)
      await expect(page.locator('main a[href="/#diagnostic-form"]')).toHaveCount(1)

      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)
      expect(overflow, `Unexpected horizontal overflow on /teardowns (${vp.name})`).toBe(false)
      expect(errors).toEqual([])
      await ctx.close()
    }
  })

  test('filters cards and drives the preview by keyboard, returning focus on close', async ({ page }) => {
    await page.goto('/teardowns')
    const visible = page.locator('main article:visible')

    for (const [name, count] of [
      ['Full-length', 3],
      ['Short', 7],
      ['Payments and banking', 4],
      ['AI and data', 3],
      ['GTM and sales', 2],
      ['Other sectors', 1],
      ['All', 10],
    ] as const) {
      const button = page.getByRole('button', { name, exact: true })
      await button.click()
      await expect(button).toHaveAttribute('aria-pressed', 'true')
      await expect(visible).toHaveCount(count)
    }

    const card = page.getByRole('button', { name: 'Heatmap.com', exact: true })
    await card.focus()
    await page.keyboard.press('Enter')
    await expect(card).toHaveAttribute('aria-pressed', 'true')
    const preview = page.getByRole('region', { name: 'Preview: Heatmap.com' })
    await expect(preview).toBeFocused()
    await expect(preview.getByRole('link', { name: 'Open the teardown' })).toHaveAttribute(
      'href',
      '/teardowns/heatmap'
    )
    await preview.getByRole('button', { name: 'Back to all' }).click()
    await expect(preview).toHaveCount(0)
    await expect(card).toBeFocused()

    // Filtering the selected card away closes its preview.
    await card.click()
    await page.getByRole('button', { name: 'Short', exact: true }).click()
    await expect(page.getByRole('region', { name: /^Preview/ })).toHaveCount(0)
  })

  test('renders named detail pages with matching metadata, schema and clean copy', async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } })
    const page = await ctx.newPage()
    const errors: string[] = []
    page.on('pageerror', (err) => errors.push(err.message))

    for (const item of PUBLIC_TEARDOWNS) {
      const res = await page.goto(`/teardowns/${item.slug}`)
      expect(res?.status()).toBe(200)
      await expect(page.locator('h1')).toHaveCount(1)
      await expect(page.locator('h1')).toHaveText(item.companyName)
      await expect(page.locator('main').getByText('Independent teardown', { exact: true })).toBeVisible()
      await expect(page.locator('main').getByText(item.verdict, { exact: true })).toBeVisible()
      await expect(page.getByRole('heading', { level: 2, name: 'Full teardown' })).toBeVisible()

      expect(await page.locator('meta[name="description"]').getAttribute('content')).toContain(item.bottleneck)
      expect(await page.locator('link[rel="canonical"]').getAttribute('href')).toBe(
        `https://www.aeostrata.com/teardowns/${item.slug}`
      )
      const schemas = (await page.locator('main script[type="application/ld+json"]').allTextContents()).map(
        (raw) => JSON.parse(raw)
      )
      expect(schemas.map((s) => s['@type'])).toEqual(['Article', 'BreadcrumbList'])
      expect(schemas[0].datePublished).toBe(item.dateISO)

      expect(await page.content()).not.toMatch(BANNED_COPY)
      const related = await page
        .getByRole('navigation', { name: 'More teardowns' })
        .locator('li a')
        .evaluateAll((els) => els.map((el) => el.getAttribute('href')))
      expect(related).toHaveLength(3)
      expect(related).not.toContain('/teardowns/strata-self-analysis')

      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)
      expect(overflow, `Mobile overflow on /teardowns/${item.slug}`).toBe(false)
    }
    expect(errors).toEqual([])
    await ctx.close()
  })

  test('keeps private and self-analysis pages noindex and out of the sitemap and llms files', async ({ page, request }) => {
    for (const item of PRIVATE_TEARDOWNS) {
      await page.goto(`/teardowns/private/${item.sectorSlug}`)
      await expect(page.locator('h1')).toHaveText(item.sector)
      await expect(page.locator('main').getByText('Private teardown, redacted', { exact: true })).toBeVisible()
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/)
      await expect(page.locator('main img')).toHaveCount(0)
    }
    await page.goto('/teardowns/strata-self-analysis')
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/)
    expect(await page.content()).not.toMatch(BANNED_COPY)

    expect((await request.get('/teardowns/private/not-a-real-entry')).status()).toBe(404)

    for (const path of ['/sitemap.xml', '/llms.txt', '/llms-full.txt']) {
      const text = await (await request.get(path)).text()
      expect(text).not.toMatch(/teardowns\/private|strata-self-analysis/)
      expect(text).not.toMatch(BANNED_COPY)
      for (const item of PUBLIC_TEARDOWNS) expect(text).toContain(`/teardowns/${item.slug}`)
    }
  })

  test('verifies core rebuilt pages, TeardownDecisionBlock with booking links, docs/terms/careers cleanup, and llms.txt consistency', async ({ browser, request }) => {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } })
    const page = await ctx.newPage()

    for (const route of ['/', '/pricing', '/services/gtm-engineering']) {
      await page.goto(route)
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)
      expect(overflow, `Mobile horizontal overflow on ${route}`).toBe(false)

      const block = page.locator('#decision-table')
      await expect(block).toBeVisible()
      await expect(block).toContainText('GTM Teardown: Eight Nodes, One Written Decision')
      await expect(block.locator('table tbody tr')).toHaveCount(3)
      await expect(block.locator('a[href^="mailto:adugbovictory@aeostrata.com"]')).toBeVisible()
      await expect(block.locator('a[href^="mailto:sales@aeostrata.com"]')).toHaveCount(0)
      expect(await block.innerText()).not.toContain('Booking link to be supplied')
    }

    for (const cleanRoute of ['/docs', '/terms', '/careers']) {
      const res = await page.goto(cleanRoute)
      expect(res?.status()).toBe(200)
      const txt = await page.evaluate(() => document.body.innerText)
      expect(txt).not.toMatch(/Foundation Node|Growth Architect|Master Architect|\$1,500|\$3,800|Ask Aria|Lead Machine Learning Architect/i)
      expect(txt).not.toMatch(/[\u2014\u2013]/)
    }

    // Intake form 7 fields
    await page.goto('/')
    const form = page.locator('#diagnostic-form')
    await expect(form).toBeVisible()
    await expect(form.locator('input, select')).toHaveCount(7)

    // llms.txt consistency
    const llmsRes = await request.get('/llms.txt')
    expect(llmsRes.status()).toBe(200)
    const llmsText = await llmsRes.text()
    expect(llmsText).toContain('Strata Engineering and Ventures')
    expect(llmsText).toContain('Victory Adugbo')
    expect(llmsText).toContain('38')
    expect(llmsText).toContain('/teardowns/act101-ai')
    expect(llmsText).not.toContain('live on-chain receipts')
    expect(llmsText).not.toMatch(/\b(OneDosh|Orokii|Cohorte)\b/i)
    expect(llmsText).not.toMatch(/[\u2014\u2013]/)

    await ctx.close()
  })
})
