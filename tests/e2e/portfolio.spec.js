import { certifications } from '../../src/data/certifications.js'
import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import fs from 'node:fs'

test('homepage and direct case study routes render', async ({ page }) => {
  await page.goto('/')
  await expect(page).toHaveTitle(/Kartik Malusare/)
  await expect(page.locator('h1')).toHaveCount(1)
  await expect(page.locator('#projects')).toBeVisible()

  await page.goto('/projects/webinar-leads')
  await expect(page.locator('h1')).toContainText('Webinar Lead Generation Campaign')
  await expect(page.locator('#main-content')).toBeVisible()
})

test('route entrances settle, skip hash changes, and recover from interrupted navigation', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/')
  const shell = page.locator('.route-transition-shell')
  await expect(shell).toHaveCSS('transform', 'none')
  await page.evaluate(() => {
    const element = document.querySelector('.route-transition-shell')
    window.__routeMotionSamples = []
    new MutationObserver(() => {
      window.__routeMotionSamples.push({
        opacity: getComputedStyle(element).opacity,
        transform: getComputedStyle(element).transform,
      })
    }).observe(element, { attributes: true, attributeFilter: ['style'] })
  })

  await page.getByRole('navigation', { name: 'Primary navigation' })
    .getByRole('link', { name: 'About', exact: true }).click()
  await expect(page).toHaveURL('/#about')
  await expect(shell).toHaveCSS('transform', 'none')

  await page.locator('#projects').evaluate((section) => section.scrollIntoView({ behavior: 'instant' }))
  const projectLink = page.getByRole('link', { name: 'View Case Study: Webinar Lead Generation Campaign' })
  await projectLink.click()
  await expect(page).toHaveURL('/campaigns/webinar-lead-generation')
  await expect.poll(() => page.evaluate(() =>
    window.__routeMotionSamples.some((sample) => Number(sample.opacity) < 1 && sample.transform !== 'none'),
  )).toBe(true)
  await expect.poll(() => shell.evaluate((element) => Number(getComputedStyle(element).opacity))).toBe(1)
  await expect(shell).toHaveCSS('transform', 'none')

  const previousSamples = await page.evaluate(() => window.__routeMotionSamples.length)
  await page.getByRole('link', { name: 'Back to Featured Campaign Work' }).click()
  await expect(page).toHaveURL('/#projects')
  await expect.poll(() => page.evaluate((from) =>
    window.__routeMotionSamples.slice(from).some((sample) => Number(sample.opacity) < 1 && sample.transform !== 'none'),
  previousSamples)).toBe(true)
  await page.locator('#projects').evaluate((section) => section.scrollIntoView({ behavior: 'instant' }))
  await page.getByRole('link', { name: 'View Case Study: Webinar Lead Generation Campaign' }).click()
  await expect(page).toHaveURL('/campaigns/webinar-lead-generation')
  await expect.poll(() => shell.evaluate((element) => Number(getComputedStyle(element).opacity))).toBe(1)
  await expect(shell).toHaveCSS('transform', 'none')

  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.getByRole('link', { name: 'Back to Featured Campaign Work' }).click()
  await expect(page).toHaveURL('/#projects')
  await expect(shell).toHaveCSS('opacity', '1')
  await expect(shell).toHaveCSS('transform', 'none')
})

test('invalid and development-only routes show custom NotFound', async ({ page }) => {
  await page.goto('/projects/invalid-project')
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible()
  await page.goto('/invalid-page')
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible()
  await page.goto('/dev/design-system')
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

  await page.getByRole('button', { name: 'Meta Ads', exact: true }).click()
  await expect(page.getByRole('button', { name: 'Meta Ads', exact: true })).toHaveAttribute('aria-pressed', 'true')
})

test('certificate dialog opens and closes accessibly', async ({ page }) => {
  test.skip(!certifications.length, 'No credentials supplied for this portfolio')
  await page.goto('/#certifications')
  const trigger = page.getByRole('button', { name: 'View Certificate' }).first()
  await trigger.click()
  await expect(page.getByRole('dialog', { name: certifications[0].title })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog', { name: certifications[0].title })).toHaveCount(0)
})

test('demo pages expose noindex metadata', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow, noarchive')
  await page.goto('/projects/webinar-leads')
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
    await page.goto('/projects/webinar-leads')
    await page.screenshot({
      path: `reports/screenshots/case-study-${width}.png`,
      fullPage: false,
    })
  }
})
