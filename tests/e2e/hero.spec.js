import { test, expect, devices } from '@playwright/test'

test('hero settles, spotlight follows the pointer, and the effect resets', async ({ page }) => {
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')
  const hero = page.locator('#home')
  const heading = hero.getByRole('heading', { level: 1 })
  await expect(heading).toHaveCSS('transform', 'none')
  await expect(hero.locator('.hero-orbit')).toHaveCSS('opacity', '1')
  const portrait = hero.getByRole('img')
  await expect.poll(() => portrait.evaluate((image) => image.complete && image.naturalWidth > 0)).toBe(true)
  await page.mouse.move(1100, 350)
  await expect(hero).toHaveAttribute('data-hero-pointer-active', '')
  await expect(hero.locator('.hero-spotlight')).toHaveCSS('opacity', '1')
  const firstX = await hero.evaluate((element) => element.style.getPropertyValue('--hero-x'))
  await page.mouse.move(1200, 420)
  await expect.poll(() => hero.evaluate((element) => element.style.getPropertyValue('--hero-x'))).not.toBe(firstX)
  await page.mouse.move(30, 10)
  // Moving over the navbar does not have to leave the hero on every layout.
  await page.locator('#about').scrollIntoViewIfNeeded()
  await page.mouse.move(150, 420)
  await expect(hero).not.toHaveAttribute('data-hero-pointer-active')
  await expect(hero.locator('.hero-spotlight')).toHaveCSS('opacity', '0')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await page.mouse.move(1000, 350)
  await expect(hero).not.toHaveAttribute('data-hero-pointer-active')
  await expect(heading).toHaveCSS('transform', 'none')
  expect(errors).toEqual([])
})

test('hero controls work in short landscape and the case study opens from Work', async ({ page }) => {
  await page.setViewportSize({ width: 844, height: 390 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  const hero = page.locator('#home')
  const navbar = page.getByRole('banner')
  const heading = hero.getByRole('heading', { level: 1 })
  expect((await heading.boundingBox()).y).toBeGreaterThan((await navbar.boundingBox()).height)
  await hero.getByRole('link', { name: 'About Me', exact: true }).click()
  await expect(page).toHaveURL(/#about$/)
  await page.goto('/')
  await hero.getByRole('link', { name: 'Scroll to About Me' }).click()
  await expect(page).toHaveURL(/#about$/)
  await page.goto('/')
  await hero.getByRole('link', { name: 'Explore My Work' }).click()
  await expect(page).toHaveURL(/#projects$/)
  await page.locator('#projects a[href="/projects/ecommerce-campaign"]').first().click()
  await expect(page).toHaveURL(/\/projects\/ecommerce-campaign$/)
})

test('touch devices retain a static spotlight and usable hero actions', async ({ browser }, testInfo) => {
  const { defaultBrowserType: _browserType, ...touch } = devices['iPhone 13']
  const context = await browser.newContext({
    ...touch,
    isMobile: testInfo.project.name !== 'firefox',
    viewport: { width: 375, height: 812 },
  })
  try {
    const page = await context.newPage()
    await page.goto('/')
    const hero = page.locator('#home')
    await expect(hero.getByRole('heading', { level: 1 })).toBeVisible()
    await hero.getByRole('link', { name: 'About Me', exact: true }).tap()
    await expect(page).toHaveURL(/#about$/)
    await expect(hero).not.toHaveAttribute('data-hero-pointer-active')
  } finally {
    await context.close()
  }
})
