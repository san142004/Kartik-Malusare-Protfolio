import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import fs from 'node:fs'

test('homepage and direct case study routes render', async ({ page }) => {
  await page.goto('/')
  await expect(page).toHaveTitle(/Marketing Portfolio/)
  await expect(page.locator('h1')).toHaveCount(1)
  await expect(page.locator('#projects')).toBeVisible()

  await page.goto('/projects/ecommerce-campaign')
  await expect(page.locator('h1')).toContainText('E-commerce Performance Marketing Campaign')
  await expect(page.locator('#main-content')).toBeVisible()
})

test('invalid routes show custom NotFound', async ({ page }) => {
  await page.goto('/projects/invalid-project')
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible()
  await page.goto('/invalid-page')
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible()
})

test('homepage has no horizontal overflow across responsive widths', async ({ page }) => {
  for (const width of [320, 375, 425, 768, 1024, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
  }
})

test('project filters and mobile navigation work', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 900 })
  await page.goto('/#projects')
  await page.getByRole('button', { name: 'Open navigation menu' }).click()
  await expect(page.getByRole('dialog', { name: 'Mobile navigation' })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('button', { name: 'Open navigation menu' })).toBeFocused()

  await page.getByRole('button', { name: 'Meta Ads' }).click()
  await expect(page.getByRole('button', { name: 'Meta Ads' })).toHaveAttribute('aria-pressed', 'true')
})

test('certificate dialog opens and closes accessibly', async ({ page }) => {
  await page.goto('/#certifications')
  const trigger = page.getByRole('button', { name: 'View Certificate' }).first()
  await trigger.click()
  await expect(page.getByRole('dialog', { name: 'Google Ads Search Certification' })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog', { name: 'Google Ads Search Certification' })).toHaveCount(0)
})

test('demo pages expose noindex metadata', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow, noarchive')
  await page.goto('/projects/ecommerce-campaign')
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow, noarchive')
})

test('homepage passes an automated WCAG 2.2 AA scan', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze()
  expect(results.violations).toEqual([])
})

test('captures responsive screenshots', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'chromium', 'Screenshots are captured once in Chromium')
  fs.mkdirSync('reports/screenshots', { recursive: true })
  for (const width of [320, 375, 425, 768, 1024, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/#home')
    await page.screenshot({
      path: `reports/screenshots/homepage-${width}.png`,
      fullPage: false,
    })
  }

  for (const width of [375, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/projects/ecommerce-campaign')
    await page.screenshot({
      path: `reports/screenshots/case-study-${width}.png`,
      fullPage: false,
    })
  }
})
