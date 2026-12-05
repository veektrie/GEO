import { test, expect } from '@playwright/test'
import { TEARDOWNS, TEARDOWNS_INTRO } from '../src/data/teardowns'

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

  test('renders /teardowns index with 11 ordered cards on desktop and single-column on mobile', async ({ browser }) => {
    for (const vp of [
      { width: 1440, height: 900, name: 'desktop' },
      { width: 390, height: 844, name: 'mobile' },
    ]) {
      const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height } })
      const page = await ctx.newPage()
      const errors: string[] = []
      page.on('pageerror', (err) => errors.push(err.message))

      await page.goto('/teardowns')
      await expect(page.getByRole('heading', { level: 1, name: 'Teardowns' })).toBeVisible()
      await expect(page.getByText(TEARDOWNS_INTRO, { exact: true })).toBeVisible()

      const cardTitles = await page.locator('main a h2').allInnerTexts()
      expect(cardTitles).toEqual(TEARDOWNS.map((t) => t.companyName))

      // Verify zero horizontal overflow
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)
      expect(overflow, `Unexpected horizontal overflow on /teardowns (${vp.name})`).toBe(false)

      if (vp.name === 'mobile') {
        const rects = await page.locator('main a').evaluateAll((els) =>
          els.slice(0, 2).map((el) => el.getBoundingClientRect().left)
        )
        expect(Math.abs(rects[0] - rects[1])).toBeLessThan(2)
      }

      expect(errors).toEqual([])
      await ctx.close()
    }
  })

  test('renders all 11 teardown detail pages with exact framing, disclaimers, schema rules, and Heatmap table', async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } })
    const page = await ctx.newPage()
    const errors: string[] = []
    page.on('pageerror', (err) => errors.push(err.message))

    for (let i = 0; i < TEARDOWNS.length; i++) {
      const item = TEARDOWNS[i]
      const res = await page.goto(`/teardowns/${item.slug}`)
      expect(res?.status()).toBe(200)

      // Single H1
      const h1s = page.locator('h1')
      await expect(h1s).toHaveCount(1)
      await expect(h1s).toHaveText(item.title)

      if (item.subtitle) {
        await expect(page.getByText(item.subtitle, { exact: true })).toBeVisible()
      }

      // Byline, framing label under byline, and verbatim disclaimer
      await expect(page.locator('header').getByText(item.byline, { exact: true })).toBeVisible()
      await expect(page.locator('header').getByText(item.framingLabel, { exact: true })).toBeVisible()
      await expect(page.locator('main').getByText(item.disclaimer, { exact: true })).toBeVisible()

      // Metadata Description = framingLabel & Canonical URL & Zero Page-Specific Schema / Price Data
      const metaDesc = await page.locator('meta[name="description"]').getAttribute('content')
      expect(metaDesc).toBe(item.framingLabel)
      const canonical = await page.locator('link[rel="canonical"]').getAttribute('href')
      expect(canonical).toBe(`https://aeostrata.com/teardowns/${item.slug}`)
      const jsonLdPayloads = await page.locator('script[type="application/ld+json"]').allInnerTexts()
      const parsedTypes = jsonLdPayloads.map((raw) => JSON.parse(raw)['@type'])
      expect(parsedTypes.every((t) => t === 'Organization' || t === 'WebSite')).toBe(true)
      for (const raw of jsonLdPayloads) {
        expect(raw).not.toMatch(/price|offers|\$[0-9]/i)
      }

      // Zero em/en dashes in visible copy
      const bodyText = await page.evaluate(() => document.body.innerText)
      expect(bodyText).not.toMatch(/[\u2014\u2013]/)
      expect(bodyText).not.toContain('1VUWCTxNo6iGmAJXc862WnXUALCT3gApCqexLC0dPkhk')
      expect(bodyText).not.toContain('1Vy-TI_F5DhqansAytZWPwb_g_krv3s84YWLFij2CaMA')

      // Heatmap 7x5 table check
      if (item.slug === 'heatmap') {
        const thCount = await page.locator('table thead th').count()
        const trCount = await page.locator('table tbody tr').count()
        expect(thCount).toBe(5)
        expect(trCount).toBe(7)
      }

      // Prev / Next + Back link check
      const footerNav = page.getByRole('navigation', { name: 'Teardown Navigation' })
      await expect(footerNav.getByRole('link', { name: /Back to all teardowns/i })).toHaveAttribute('href', '/teardowns')
      if (i > 0) {
        await expect(footerNav.getByRole('link', { name: /Previous Teardown/i })).toHaveAttribute('href', `/teardowns/${TEARDOWNS[i - 1].slug}`)
      } else {
        await expect(footerNav.getByRole('link', { name: /Previous Teardown/i })).toHaveCount(0)
      }
      if (i < TEARDOWNS.length - 1) {
        await expect(footerNav.getByRole('link', { name: /Next Teardown/i })).toHaveAttribute('href', `/teardowns/${TEARDOWNS[i + 1].slug}`)
      } else {
        await expect(footerNav.getByRole('link', { name: /Next Teardown/i })).toHaveCount(0)
      }

      // Mobile viewport horizontal overflow check
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)
      expect(overflow, `Mobile overflow on /teardowns/${item.slug}`).toBe(false)
    }

    expect(errors).toEqual([])
    await ctx.close()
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
      await expect(block).toContainText('24-Hour GTM Teardown: Eight Nodes & Written Decision Table')
      await expect(block.locator('table tbody tr')).toHaveCount(4)
      await expect(block.locator('a[href^="mailto:adugbovictory@aeostrata.com"]')).toBeVisible()
      await expect(block.locator('a[href^="mailto:sales@aeostrata.com"]')).toHaveCount(2)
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
