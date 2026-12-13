import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test('redesigned sections fit the full responsive matrix and expose readable content', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/#about')
  await expect(page.locator('#tools .tool-node')).toHaveCount(15)
  await page.evaluate(() => document.fonts.ready)
  for (const width of [320, 375, 425, 768, 1024, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: width === 768 ? 390 : 900 })
    const audit = await page.evaluate(() => {
      const content = [...document.querySelectorAll('#about h2, #about figure, #expertise article, #tools .tool-node')];
      const rects = content.map((element) => element.getBoundingClientRect())
      return rects.length === 20 && document.documentElement.scrollWidth <= innerWidth
        && rects.every((rect) => rect.left >= 0 && rect.right <= innerWidth && rect.height > 0)
    })
    expect(audit, 'section bounds at ' + width).toBe(true)
  }
  await expect(page.locator('#about img')).toHaveCount(0)
  await expect(page.locator('#expertise article')).toHaveCount(4)
  await expect(page.locator('#tools .tool-node')).toHaveCount(15)
})

test('expertise tiles use two columns on roomier phones while staying readable', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await page.evaluate(() => document.fonts.ready)
  const grid = page.locator('.expertise-bento__grid')
  for (const width of [320, 375, 425]) {
    await page.setViewportSize({ width, height: 900 })
    await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))))
    const layout = await grid.evaluate((element) => {
      const cards = [...element.querySelectorAll('.expertise-card')]
      const columns = getComputedStyle(element).gridTemplateColumns.split(' ').length
      const cardWidths = cards.map((card) => card.getBoundingClientRect().width)
      const readable = cards.every((card) => [...card.querySelectorAll('h3, p')].every((text) =>
        text.scrollWidth <= text.clientWidth + 1,
      ))
      const headingsUnbroken = cards.every((card) => {
        const heading = card.querySelector('h3')
        const text = heading.firstChild
        if (!text || text.nodeType !== Node.TEXT_NODE) return false
        const range = document.createRange()
        return [...text.textContent.matchAll(/\S+/g)].every((word) => {
          range.setStart(text, word.index)
          range.setEnd(text, word.index + word[0].length)
          return range.getClientRects().length === 1
        })
      })
      return { columns, cardWidths, readable, headingsUnbroken }
    })
    expect(layout.columns, 'expertise columns at ' + width).toBe(width >= 375 ? 2 : 1)
    expect(layout.readable, 'expertise text at ' + width).toBe(true)
    expect(layout.headingsUnbroken, 'expertise heading word wrapping at ' + width).toBe(true)
    if (width >= 375) expect(layout.cardWidths[0]).toBeCloseTo(layout.cardWidths[1], 0)
  }
})

test('spotlight resets, normal scroll motion settles, and reduced motion reveals static content', async ({ page }) => {
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')
  const card = page.locator('#expertise article').first()
  await expect(card).toBeAttached()
  await page.locator('#expertise').evaluate((section) => section.scrollIntoView({ behavior: 'instant' }))
  await expect(card).toHaveCSS('opacity', '1')
  await card.hover({ position: { x: 100, y: 70 } })
  await expect.poll(() => card.evaluate((element) => element.style.getPropertyValue('--spotlight-opacity'))).toBe('1')
  await page.mouse.move(0, 0)
  await expect.poll(() => card.evaluate((element) => element.style.getPropertyValue('--spotlight-opacity'))).toBe('0')

  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/#tools')
  await expect(page.locator('#tools h2')).toBeInViewport()
  await expect(page.locator('#about .editorial-about__body')).toBeVisible()
  await page.locator('#tools .tool-node').last().scrollIntoViewIfNeeded()
  await expect(page.locator('#tools .tool-node .tool-node__image')).toHaveCount(15)
  await card.hover()
  await expect.poll(() => card.evaluate((element) => element.style.getPropertyValue('--spotlight-opacity'))).not.toBe('1')
  expect(errors).toEqual([])
})

test('mobile editorial content passes axe and the tools hash keeps Expertise active', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 850 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/#tools')
  await expect(page.locator('#tools h2')).toBeInViewport()
  await expect(page.locator('header nav a[href$="#expertise"]')).toHaveAttribute('aria-current', 'location')
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
  const menu = page.getByRole('button', { name: 'Open navigation menu' })
  await menu.click()
  await expect(page.getByRole('dialog').getByRole('link', { name: 'Home' })).toHaveAttribute('aria-current', 'location')
  await page.keyboard.press('Escape')
  await expect(menu).toBeFocused()
  const results = await new AxeBuilder({ page }).include('#about').include('#expertise').include('#tools')
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze()
  expect(results.violations).toEqual([])
})
