import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

const tags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']

test('closing sections and preview fit the eight viewport widths and short landscape', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/#certifications')
  await expect(page.locator('.credential-card')).toHaveCount(4)
  await page.evaluate(() => document.fonts.ready)
  for (const width of [320, 375, 425, 768, 1024, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: width === 768 ? 390 : 900 })
    await expect.poll(() => page.evaluate(() => {
      const items = [...document.querySelectorAll('.credential-card, .academic-entry, .contact-title, .signature-footer__wordmark')]
      return items.length === 8 && document.documentElement.scrollWidth <= innerWidth && items.every((element) => {
        const box = element.getBoundingClientRect()
        return box.left >= 0 && box.right <= innerWidth + 1 && box.height > 0
      })
    })).toBe(true)
    const trigger = page.getByRole('button', { name: 'View Certificate' }).first()
    await trigger.click()
    const dialog = page.getByRole('dialog')
    await expect(dialog).toBeVisible()
    const close = dialog.getByRole('button', { name: 'Close certificate preview' })
    await expect(close).toBeFocused()
    await expect(close).toBeInViewport()
    await page.keyboard.press('Escape')
    await expect(dialog).toHaveCount(0)
    await expect(trigger).toBeFocused()
  }
})

test('closing surfaces, the native preview and shared case footer pass axe and keyboard checks', async ({ page }) => {
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()) })
  await page.setViewportSize({ width: 375, height: 812 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/#certifications')
  const trigger = page.getByRole('button', { name: 'View Certificate' }).first()
  await trigger.focus()
  await page.keyboard.press('Enter')
  const dialog = page.getByRole('dialog', { name: 'Google Ads Search Certification' })
  const close = dialog.getByRole('button', { name: 'Close certificate preview' })
  await expect(close).toBeFocused()
  await page.keyboard.press('Shift+Tab')
  await expect(close).toBeFocused()
  await expect.poll(() => dialog.getByRole('img').evaluate((image) => image.complete && image.naturalWidth > 0)).toBe(true)
  expect((await new AxeBuilder({ page }).withTags(tags).analyze()).violations).toEqual([])
  await page.keyboard.press('Escape')
  await expect(trigger).toBeFocused()
  expect((await new AxeBuilder({ page }).include('#certifications').include('#education').include('#contact').include('footer').withTags(tags).analyze()).violations).toEqual([])
  await page.goto('/projects/ecommerce-campaign')
  const footer = page.getByRole('contentinfo')
  await expect(footer).toHaveCount(1)
  await expect(footer.getByRole('link', { name: 'Contact', exact: true })).toHaveAttribute('href', '/#contact')
  expect((await new AxeBuilder({ page }).withTags(tags).analyze()).violations).toEqual([])
  const top = footer.getByRole('button', { name: 'Back to top' })
  await top.scrollIntoViewIfNeeded()
  await top.focus()
  await page.keyboard.press('Enter')
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0)
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused()
  await footer.getByRole('link', { name: 'Contact', exact: true }).click()
  await expect(page).toHaveURL('/#contact')
  expect(errors).toEqual([])
})

test('closing spotlight tracks live pointer coordinates and resets for reduced motion', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/#contact')
  const contact = page.locator('#contact')
  await contact.hover({ position: { x: 980, y: 190 } })
  await expect(contact).toHaveAttribute('data-contact-pointer-active', '')
  await expect(contact.locator('.contact-field__spotlight')).toHaveCSS('opacity', '1')
  await page.mouse.move(0, 0)
  await expect(contact).not.toHaveAttribute('data-contact-pointer-active')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await contact.hover({ position: { x: 980, y: 190 } })
  await expect(contact).not.toHaveAttribute('data-contact-pointer-active')
  await expect(contact.locator('.contact-field__spotlight')).toBeHidden()
  await expect(contact.getByRole('heading', { name: "Let's Connect" })).toHaveCSS('transform', 'none')
})
