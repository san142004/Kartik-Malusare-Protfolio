import { test, expect, devices } from '@playwright/test'

// Resolve against Playwright's baseURL for both root and repository previews.
const base = './'

test('navbar scrolls out of view on home and case studies', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  for (const width of [375, 1440]) {
    await page.setViewportSize({ width, height: 812 })
    for (const route of [base, './projects/webinar-leads']) {
      await page.goto(route)
      const header = page.getByRole('banner')
      await expect(header).toBeInViewport()
      await page.evaluate(() => window.scrollTo({ top: 450, behavior: 'instant' }))
      await expect(header).not.toBeInViewport()
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
      await expect(header).toBeInViewport()
    }
  }
})

test('hero waves cover the section, follow the pointer, and respect reduced motion without playback controls', async ({ page }) => {
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  page.on('response', (response) => {
    if (response.status() >= 400) errors.push(response.status() + ' ' + response.url())
  })
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto(base)
  const hero = page.locator('#home')
  const canvas = hero.locator('canvas')
  const heading = hero.getByRole('heading', { level: 1 })
  const light = hero.locator('.hero-wave__pointer-light')
  await expect(hero.getByRole('button', { name: /background motion/i })).toHaveCount(0)
  const frame = () => canvas.evaluate((element) => element.toDataURL())

  await expect(heading).toHaveCSS('transform', 'none')
  await expect(hero.getByRole('img')).toHaveCount(0)
  expect(await canvas.boundingBox()).toEqual(await hero.boundingBox())
  await expect(canvas).toHaveCSS('pointer-events', 'none')
  await expect.poll(frame).not.toBe(await frame())

  const work = hero.getByRole('link', { name: 'Explore My Work' })
  const workBounds = await work.boundingBox()
  await page.mouse.move(1100, 350)
  await expect.poll(() => light.evaluate((element) => Number(element.style.opacity))).toBeGreaterThan(0.5)
  const firstPosition = await light.evaluate((element) => element.style.transform)
  await page.mouse.move(1200, 420)
  await expect.poll(() => light.evaluate((element) => element.style.transform)).not.toBe(firstPosition)
  expect(await work.boundingBox()).toEqual(workBounds)
  await work.hover()
  await expect(work).toHaveCSS('transform', 'none')
  expect(await work.boundingBox()).toEqual(workBounds)
  await page.mouse.move(600, 40)
  await expect(light).toHaveCSS('opacity', '0')

  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))))
  const reducedFrame = await frame()
  await page.mouse.move(1100, 350)
  await expect(light).toHaveCSS('opacity', '0')
  await expect(heading).toHaveCSS('transform', 'none')
  expect(await frame()).toBe(reducedFrame)
  expect(errors).toEqual([])
})

test('hero remains usable without Canvas 2D', async ({ page }) => {
  await page.addInitScript(() => { HTMLCanvasElement.prototype.getContext = () => null })
  await page.goto(base)
  const hero = page.locator('#home')
  await expect(hero.locator('.hero-wave__fallback')).toBeVisible()
  await expect(hero.getByRole('button', { name: 'Pause background motion' })).toHaveCount(0)
  await hero.getByRole('link', { name: 'Let’s Connect', exact: true }).click()
  await expect(page).toHaveURL(/#contact$/)
})

test('hero fits viewport widths from 320px to 1920px', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto(base)
  for (const width of [320, 375, 768, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 })
    const hero = page.locator('#home')
    await expect(hero.getByRole('heading', { level: 1 })).toBeVisible()
    expect(await hero.evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(width)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
  }
})

test('hero controls work in short landscape and the case study opens from Work', async ({ page }) => {
  await page.setViewportSize({ width: 844, height: 390 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto(base)
  const hero = page.locator('#home')
  const navbar = page.getByRole('banner')
  const heading = hero.getByRole('heading', { level: 1 })
  expect((await heading.boundingBox()).y).toBeGreaterThan((await navbar.boundingBox()).height)
  await hero.getByRole('link', { name: 'Let’s Connect', exact: true }).click()
  await expect(page).toHaveURL(/#contact$/)
  await page.goto(base)
  await hero.getByRole('link', { name: 'Scroll to About Me' }).click()
  await expect(page).toHaveURL(/#about$/)
  await page.goto(base)
  await hero.getByRole('link', { name: 'Explore My Work' }).click()
  await expect(page).toHaveURL(/#projects$/)
  await page.locator('#projects a[href$="/campaigns/webinar-lead-generation"]').first().click()
  await expect(page).toHaveURL(/\/campaigns\/webinar-lead-generation$/)
})

test('touch devices animate without pointer lighting and retain usable hero actions', async ({ browser }, testInfo) => {
  const { defaultBrowserType: _browserType, ...touch } = devices['iPhone 13']
  const context = await browser.newContext({
    ...touch,
    isMobile: testInfo.project.name !== 'firefox',
    viewport: { width: 375, height: 812 },
  })
  try {
    const page = await context.newPage()
    await page.goto(base)
    const hero = page.locator('#home')
    await expect(hero.getByRole('heading', { level: 1 })).toBeVisible()
    const frame = () => hero.locator('canvas').evaluate((canvas) => canvas.toDataURL())
    await expect.poll(frame).not.toBe(await frame())
    await hero.getByRole('link', { name: 'Let’s Connect', exact: true }).tap()
    await expect(page).toHaveURL(/#contact$/)
    await expect(hero.locator('.hero-wave__pointer-light')).toHaveCSS('opacity', '0')
  } finally {
    await context.close()
  }
})
