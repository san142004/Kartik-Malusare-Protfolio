import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

const tags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']
const slugs = ['webinar-leads', 'webinar-november']

test('scroll, orbit controls and reported campaign values work with and without motion', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')
  const camera = page.locator('.flight-camera')
  const depth = () => camera.evaluate((node) => new DOMMatrix(getComputedStyle(node).transform).m43)
  await page.evaluate(() => window.scrollTo({ top: 400, behavior: 'instant' }))
  await expect.poll(depth).toBeGreaterThan(0)
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
  await expect.poll(depth).toBe(0)
  const orbit = page.locator('.tool-universe')
  await orbit.getByRole('button', { name: /Google Ads/ }).focus()
  await expect(orbit.locator('.tool-caption')).toContainText('Fundamentals')
  await orbit.getByRole('button', { name: /ChatGPT/ }).focus()
  await expect(orbit.locator('.tool-caption')).toContainText('Beginner / Exploring')
  await page.getByRole('link', { name: /View Case Study: Webinar Lead/ }).click()
  const panel = page.locator('.cm-kpis')
  await panel.scrollIntoViewIfNeeded()
  const values = ['156', '₹17.40', '₹2,714.35', '45,901', '38,123', '1.20', '₹59.13']
  await expect(panel.locator('strong [aria-hidden]')).toHaveText(values)
  await panel.getByRole('button', { name: 'Frequency 1.20' }).click()
  await expect(page.locator('main section > [aria-live]')).toContainText('Average number of impressions')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(panel.locator('strong [aria-hidden]')).toHaveText(values)
  await page.goBack()
  await expect.poll(depth).toBe(0)
})

test('journey and case study layouts fit all eight widths and short landscape', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  for (const route of ['/#experience', '/projects/webinar-leads']) {
    await page.goto(route)
    await expect(page.locator('h1')).toHaveCount(1)
    await page.evaluate(() => document.fonts.ready)
    for (const width of [320, 375, 425, 768, 1024, 1280, 1440, 1920]) {
      await page.setViewportSize({ width, height: width === 768 ? 390 : 900 })
      await expect.poll(() => page.evaluate(() => {
        const items = [...document.querySelectorAll('.journey-milestone, .cm-card, .case-chapter, .case-header h1')]
        return items.length > 0 && document.documentElement.scrollWidth <= innerWidth &&
          items.every((element) => {
            const bounds = element.getBoundingClientRect()
            return bounds.left >= 0 && bounds.right <= innerWidth + 1 && bounds.height > 0
          })
      }), route + ' at ' + width).toBe(true)
    }
  }
})

test('journey progress, project spotlight and reading progress respond to scroll and preferences', async ({ page }) => {
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()) })
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')
  const progress = (locator) => locator.evaluate((element) => Number(element.style.getPropertyValue('--reading-progress')))
  const rail = page.locator('.journey-track__rail span')
  await page.locator('.journey-milestone').last().scrollIntoViewIfNeeded()
  await expect.poll(() => progress(rail)).toBeGreaterThan(0)
  const card = page.locator('#projects .cm-card').first()
  await card.hover({ position: { x: 120, y: 60 } })
  await expect.poll(() => card.evaluate((element) => element.style.getPropertyValue('--spotlight-opacity'))).toBe('1')
  await page.mouse.move(0, 0)
  await expect.poll(() => card.evaluate((element) => element.style.getPropertyValue('--spotlight-opacity'))).toBe('0')
  await card.getByRole('link').click()
  const bar = page.locator('.case-reading-bar span')
  await expect(page.locator('#main-content')).toBeFocused()
  await page.locator('.cm-gallery').scrollIntoViewIfNeeded()
  await expect.poll(() => progress(bar)).toBeGreaterThan(0)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(page.locator('.case-reading-bar')).toBeHidden()
  await expect.poll(() => progress(bar)).toBe(0)
  expect(errors).toEqual([])
})

test('project arrow responds to pointer motion without shifting its link hitbox', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/#projects')
  const link = page.getByRole('link', { name: 'View Case Study: Webinar Lead Generation Campaign' })
  const arrow = link.locator('.showcase-link__icon')
  await arrow.scrollIntoViewIfNeeded()
  const before = await link.boundingBox()

  await arrow.hover({ position: { x: 12, y: 15 } })
  await expect.poll(() => arrow.evaluate((element) => element.style.getPropertyValue('--magnetic-x'))).not.toBe('')
  expect(await link.boundingBox()).toEqual(before)

  await page.mouse.move(0, 0)
  await expect.poll(() => arrow.evaluate((element) => element.style.getPropertyValue('--magnetic-x'))).toBe('')
  expect(await link.boundingBox()).toEqual(before)
})

test('each case opens directly and the next project preserves browser history', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  for (const slug of slugs) {
    await page.goto('/projects/' + slug)
    await expect(page.locator('#case-title')).toBeVisible()
    const art = page.locator('.case-header img')
    await expect.poll(() => art.evaluate((image) => image.complete && image.naturalWidth > 0)).toBe(true)
    await expect(page.locator('.case-reading-bar')).toHaveCount(1)
  }
  const href = await page.getByRole('region', { name: 'Next Project' }).getByRole('link').first().getAttribute('href')
  await page.getByRole('region', { name: 'Next Project' }).getByRole('link').first().click()
  await expect(page).toHaveURL(href)
  await expect(page.locator('#main-content')).toBeFocused()
  await page.goBack()
  await expect(page).toHaveURL('/projects/webinar-november')
  await page.goForward()
  await expect(page).toHaveURL(href)
  await page.getByRole('link', { name: 'Back to Projects' }).click()
  await expect(page).toHaveURL('/#projects')
  await expect(page.locator('.case-reading-bar')).toHaveCount(0)
})

test('mobile project controls and editorial case study pass axe', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 850 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/#projects')
  const filters = page.getByRole('group', { name: 'Filter projects by category' })
  await filters.getByRole('button', { name: 'Lead Generation' }).click()
  await filters.getByRole('button', { name: 'Payment Results' }).click()
  await expect(filters.getByRole('button', { name: 'Payment Results' })).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('#projects article')).toHaveCount(1)
  expect((await new AxeBuilder({ page }).include('#projects').withTags(tags).analyze()).violations).toEqual([])
  await page.goto('/projects/webinar-leads')
  await expect(page.locator('#case-title')).toBeVisible()
  expect((await new AxeBuilder({ page }).withTags(tags).analyze()).violations).toEqual([])
})
