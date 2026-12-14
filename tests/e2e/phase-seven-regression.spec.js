import { certifications } from '../../src/data/certifications.js'
import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { projects } from '../../src/data/projects.js'

const accessibilityTags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']

test('all case studies retain safe metadata, readable titles, and loaded artwork', async ({ page }) => {
  const errors = []
  const warnings = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
    if (message.type() === 'warning') warnings.push(message.text())
  })

  await page.emulateMedia({ reducedMotion: 'reduce' })
  for (const width of [320, 375]) {
    await page.setViewportSize({ width, height: width === 320 ? 568 : 812 })
    for (const project of projects) {
      await page.goto('/projects/' + project.slug)
      const title = page.locator('#case-title')
      await expect(title).toHaveText(project.title)
      await expect(page).toHaveTitle(project.title + ' | Marketing Portfolio')
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow, noarchive')
      await expect(page.locator('meta[property="og:title"]')).toHaveCount(1)
      await expect(page.locator('meta[property="og:description"]')).toHaveCount(1)
      await expect(page.locator('link[rel="canonical"]')).toHaveCount(0)
      const preloadedFonts = await page.locator('link[rel="preload"][as="font"]').evaluateAll((links) =>
        links.map((link) => link.href),
      )
      expect(preloadedFonts).toHaveLength(2)
      expect(preloadedFonts.every((href) => href.includes('/assets/') && href.endsWith('.woff2'))).toBe(true)

      const layout = await page.evaluate(async () => {
        await document.fonts.ready
        await Promise.all([...document.images].map((image) => {
          image.loading = 'eager'
          return image.decode().catch(() => undefined)
        }))
        const heading = document.querySelector('#case-title')
        const bounds = heading.getBoundingClientRect()
        return {
          documentWidth: document.documentElement.scrollWidth,
          viewportWidth: innerWidth,
          headingLeft: bounds.left,
          headingRight: bounds.right,
          headingWidth: bounds.width,
          headingScrollWidth: heading.scrollWidth,
          imagesLoaded: [...document.images].every((image) => image.naturalWidth > 0),
        }
      })

      expect(layout.documentWidth, project.slug + ' document overflow at ' + width).toBeLessThanOrEqual(width)
      expect(layout.headingLeft, project.slug + ' title left edge at ' + width).toBeGreaterThanOrEqual(0)
      expect(layout.headingRight, project.slug + ' title right edge at ' + width).toBeLessThanOrEqual(width + 1)
      expect(layout.headingScrollWidth, project.slug + ' title overflow at ' + width).toBeLessThanOrEqual(layout.headingWidth + 1)
      expect(layout.imagesLoaded, project.slug + ' artwork').toBe(true)

      if (width === 375) {
        const results = await new AxeBuilder({ page }).withTags(accessibilityTags).analyze()
        expect(results.violations, project.slug + ' axe violations').toEqual([])
      }
    }
  }
  expect(errors).toEqual([])
  expect(warnings).toEqual([])
})

test('mobile menu, certificate preview, filtered projects, and not-found pass axe', async ({ page }) => {
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/#projects')

  const menuTrigger = page.getByRole('button', { name: 'Open navigation menu' })
  await menuTrigger.click()
  await expect(page.getByRole('dialog', { name: 'Mobile navigation' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Dismiss mobile navigation' })).toBeFocused()
  expect(await page.evaluate(() => document.body.style.overflow)).toBe('hidden')
  expect((await new AxeBuilder({ page }).withTags(accessibilityTags).analyze()).violations).toEqual([])
  await page.keyboard.press('Escape')
  await expect(menuTrigger).toBeFocused()
  expect(await page.evaluate(() => document.body.style.overflow)).toBe('')

  const filters = page.getByRole('group', { name: 'Filter projects by category' })
  await filters.getByRole('button', { name: 'Payment Results' }).click()
  await expect(page.locator('#projects article')).toHaveCount(1)
  expect((await new AxeBuilder({ page }).include('#projects').withTags(accessibilityTags).analyze()).violations).toEqual([])

  if (certifications.length) {
    await page.goto('/#certifications')
    await page.getByRole('button', { name: 'View Certificate' }).first().click()
    await expect(page.getByRole('dialog', { name: certifications[0].title })).toBeVisible()
    expect((await new AxeBuilder({ page }).withTags(accessibilityTags).analyze()).violations).toEqual([])
    await page.keyboard.press('Escape')
  }
  await page.goto('/invalid-route')
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible()
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow, noarchive')
  expect((await new AxeBuilder({ page }).withTags(accessibilityTags).analyze()).violations).toEqual([])
  expect(errors).toEqual([])
})

test('certificate dialog controls stay visible at narrow and short viewports', async ({ page }) => {
  test.skip(!certifications.length, 'No credentials supplied for this portfolio')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  for (const viewport of [{ width: 320, height: 568 }, { width: 667, height: 375 }, { width: 844, height: 390 }]) {
    await page.setViewportSize(viewport)
    await page.goto('/#certifications')
    const trigger = page.getByRole('button', { name: 'View Certificate' }).first()
    await trigger.click()
    const dialog = page.getByRole('dialog', { name: certifications[0].title })
    const bounds = await dialog.boundingBox()
    const close = dialog.getByRole('button', { name: 'Close certificate preview' })
    const closeBounds = await close.boundingBox()

    await expect(dialog).toBeVisible()
    await expect(close).toBeInViewport()
    expect(bounds.x).toBeGreaterThanOrEqual(0)
    expect(bounds.y).toBeGreaterThanOrEqual(0)
    expect(bounds.x + bounds.width).toBeLessThanOrEqual(viewport.width + 1)
    expect(bounds.y + bounds.height).toBeLessThanOrEqual(viewport.height + 1)
    expect(closeBounds.height).toBeGreaterThanOrEqual(43.9)
    await page.keyboard.press('Escape')
    await expect(trigger).toBeFocused()
  }
})
