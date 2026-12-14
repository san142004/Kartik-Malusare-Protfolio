import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

const awareness = '/campaigns/azurro-brand-awareness'
const lead = '/campaigns/webinar-lead-generation'
const payment = '/campaigns/webinar-payment'

for (const width of [375, 768, 1440]) {
  test('campaign navigation, layout and performance at ' + width, async ({ page }) => {
    test.setTimeout(90000)
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    page.on('console', message => { if (message.type() === 'error') errors.push(message.text()) })
    await page.setViewportSize({ width, height: 900 })
    await page.emulateMedia({ reducedMotion: width === 1440 ? 'no-preference' : 'reduce' })
    await page.goto('/#projects')
    const cards = page.locator('.cm-card')
    await expect(cards).toHaveCount(3)
    await page.locator('.cm-stats').scrollIntoViewIfNeeded()
    await expect(page.locator('.cm-stats dd [aria-hidden]')).toHaveText(['03', '₹10,045.17', '546,114', '156', '765', '411,564', 'Meta Ads'])
    const rows = await cards.evaluateAll(nodes => nodes.map(node => node.offsetTop))
    expect(new Set(rows).size).toBe(width === 1440 ? 1 : width === 768 ? 2 : 3)
    for (const route of ['/#projects', lead, payment, awareness]) {
      if (route !== '/#projects') {
        await page.goto('/#projects')
        await page.locator('#projects a[href="' + route + '"]').click()
        await expect(page).toHaveURL(route)
        await page.reload()
      }
      const section = page.locator('.cm')
      await expect(section).toBeVisible()
      expect(await section.evaluate(node => node.scrollWidth <= node.clientWidth)).toBe(true)
      if (width === 375) {
        const report = await new AxeBuilder({ page }).include('.cm').withTags(['wcag2a','wcag2aa','wcag21aa']).analyze()
        expect(report.violations.map(item => item.id)).toEqual([])
        await expect(section).toHaveCSS('animation-name', 'none')
      }
      if (route === '/#projects') {
        await expect(page.locator('.cm-budget')).toContainText('27.02%')
        await expect(page.locator('.cm-budget')).toContainText('60.63%')
        await expect(page.locator('.cm-budget')).toContainText('12.35%')
        const comparisons = {
          Reach: ['38,123', '32,016', '411,564'], Impressions: ['45,901', '40,529*', '459,684'],
          CPM: ['₹59.13', '₹150.29', '₹2.70'], Frequency: ['1.20', '1.27', '1.12'], 'Ad Spend': ['₹2,714.35', '₹6,090.30*', '₹1,240.52'],
        }
        for (const [label, expected] of Object.entries(comparisons)) {
          const button = page.locator('.cm-select').getByText(label, { exact: true })
          await button.press('Enter')
          await expect(button).toHaveAttribute('aria-pressed', 'true')
          await expect(page.locator('.cm-series b')).toHaveText(expected)
        }
        await page.locator('.cm-series button').first().focus()
        await expect(page.getByRole('tooltip')).toBeVisible()
        await page.keyboard.press('Escape')
        await expect(page.getByRole('tooltip')).toHaveCount(0)
        continue
      }
      await expect(page.locator('.cm-bar')).toHaveCount(3)
      await expect(page.locator('.cm-shot')).toHaveCount(route === awareness ? 2 : 5)
      await expect(page.locator('.cm-kpis button')).toHaveCount(route === awareness ? 8 : 7)
      await expect(page.locator('h1')).toHaveText(route === awareness ? "Azurro's Brand Awareness Campaign" : route === lead ? 'Webinar Lead Generation Campaign' : 'Webinar Payment Campaign')
      await page.locator('.cm-kpis button').last().press('Enter')
      await expect(page.locator('.cm-kpis button').last()).toHaveAttribute('aria-pressed', 'true')
    }
    await expect(page.locator('.cm-reports')).toContainText('213,783')
    await expect(page.locator('.cm-reports')).toContainText('₹503.56')
    await expect(page.locator('.cm-reports')).toContainText('411,564')
    await page.getByText('Previous campaign').press('Enter')
    await expect(page.locator('h1')).toHaveText('Webinar Payment Campaign')
    await page.getByText('Previous campaign').press('Enter')
    await expect(page).toHaveURL(lead)
    await expect(page.locator('h1')).toHaveText('Webinar Lead Generation Campaign')
    await expect(page.locator('main')).toBeFocused()
    await page.getByText('Next campaign').press('Enter')
    await expect(page).toHaveURL(payment)
    await expect(page.locator('h1')).toHaveText('Webinar Payment Campaign')
    await expect(page.locator('main')).toBeFocused()
    await page.getByText('Next campaign').press('Enter')
    await expect(page.locator('h1')).toHaveText("Azurro's Brand Awareness Campaign")
    await page.getByText('Back to Featured Campaign Work').press('Enter')
    await expect(page.locator('#projects')).toBeFocused()
    if (width === 1440) {
      const nav = page.getByRole('navigation', { name: 'Primary navigation' })
      await nav.getByRole('link', { name: 'About' }).click()
      await expect(page).toHaveURL('/#about')
      await nav.getByRole('link', { name: 'Work' }).click()
      await expect(page).toHaveURL('/#projects')
    }
    expect(errors).toEqual([])
  })
}

for (const routePath of [lead, payment, awareness]) {
  test('gallery zoom, swipe and focus return on ' + routePath, async ({ page }) => {
    const [first, second] = routePath === awareness
      ? ['Campaign Performance Report', 'Earlier Performance Overview']
      : ['Campaign Overview', 'Ad Creatives']
    // Inject only in this browser. No sample image is added to campaign records.
    await page.route('**/assets/index-*.js', async route => {
      const response = await route.fetch()
      const fixture = { type: first, approved: true, src: '/images/tools/meta.svg', alt: 'Test fixture' }
      const images = [fixture, { ...fixture, src: '/images/tools/google-ads.svg', type: second }]
      const body = (await response.text()).replaceAll('screenshots:[]', 'screenshots:' + JSON.stringify(images))
      await route.fulfill({ response, body })
    })
    await page.goto(routePath)
    const opener = page.locator('button.cm-shot').first()
    await opener.press('Enter')
    const dialog = page.getByRole('dialog')
    await expect(dialog).toBeVisible()
    await dialog.getByRole('button', { name: 'Zoom in' }).press('Enter')
    await expect(dialog.locator('img')).toHaveAttribute('style', /200%/)
    await dialog.getByRole('button', { name: 'Zoom out' }).press('Enter')
    await expect(dialog.locator('img')).toHaveAttribute('style', /100%/)
    await page.keyboard.press('ArrowRight')
    await expect(dialog).toHaveAccessibleName(second)
    await dialog.getByRole('button', { name: 'Previous image' }).click()
    await expect(dialog).toHaveAccessibleName(first)
    await page.keyboard.press('Escape')
    await expect(dialog).toBeHidden()
    await expect(opener).toBeFocused()
    await page.setViewportSize({ width: 375, height: 780 })
    await opener.click()
    const view = dialog.locator('.cm-viewport')
    await view.dispatchEvent('touchstart', { touches: [{ identifier: 1, clientX: 270, clientY: 210 }] })
    await view.dispatchEvent('touchend', { changedTouches: [{ identifier: 1, clientX: 50, clientY: 210 }] })
    await expect(dialog).toHaveAccessibleName(second)
    await dialog.getByRole('button', { name: 'Next image' }).click()
    await expect(dialog).toHaveAccessibleName(first)
    await dialog.getByRole('button', { name: 'Close screenshot' }).click()
    await expect(dialog).toBeHidden()
  })
}
