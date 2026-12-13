import { afterEach } from 'vitest'
import { StrictMode } from 'react'
import { render, screen } from '@testing-library/react'
import Hero from '../components/sections/Hero.jsx'
import { profile } from '../data/profile.js'

beforeEach(() => vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null))
afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

it('renders long content with one heading and accessible section actions', () => {
  const name = 'A portfolio owner with a much longer display name'
  const headline = 'A longer editorial headline with a different ending'
  render(<Hero content={{ ...profile, name, heroHeadline: headline }} />)
  expect(screen.getByText(name)).toBeVisible()
  expect(screen.getByRole('heading', { level: 1, name: headline })).toBeVisible()
  expect(screen.getByRole('link', { name: 'Explore My Work' })).toHaveAttribute('href', '#projects')
  expect(screen.getByRole('link', { name: 'Let’s Connect' })).toHaveAttribute('href', '#contact')
  expect(screen.getByRole('link', { name: 'Scroll to About Me' })).toHaveAttribute('href', '#about')
})

it('uses a decorative fallback and omits motion controls without Canvas 2D', () => {
  const { container } = render(<Hero content={{ ...profile, profileImage: '/photo.webp', profileImageAlt: 'Client portrait' }} />)
  expect(screen.queryByRole('img')).toBeNull()
  expect(container.querySelector('canvas')).toHaveAttribute('aria-hidden', 'true')
  expect(container.querySelector('canvas')).not.toHaveAttribute('data-ready')
  expect(container.querySelector('.hero-wave__fallback')).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'Pause background motion' })).toBeNull()
})

it.each([null, '//example.com/file.pdf', '/\\example.com/file.pdf'])('omits the unavailable or external CV path %s', (resumePath) => {
  render(<Hero content={{ ...profile, resumePath }} />)
  expect(screen.queryByRole('link', { name: 'Download CV' })).toBeNull()
})

it('retains the download action for a local PDF', () => {
  render(<Hero content={{ ...profile, resumePath: '/resume/portfolio.pdf' }} />)
  expect(screen.getByRole('link', { name: 'Download CV' })).toHaveAttribute('download')
})

it('leaves the heading in its static state with reduced motion', () => {
  render(<Hero />)
  expect(screen.getByRole('heading', { level: 1 })).not.toHaveAttribute('style')
})

it('cancels its single frame and disconnects observers on StrictMode unmount', () => {
  vi.spyOn(window, 'matchMedia').mockImplementation((query) => ({
    matches: query.includes('pointer: fine'),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }))
  HTMLCanvasElement.prototype.getContext.mockReturnValue({})
  vi.spyOn(document, 'hidden', 'get').mockReturnValue(false)
  const request = vi.spyOn(window, 'requestAnimationFrame').mockReturnValue(789)
  const cancel = vi.spyOn(window, 'cancelAnimationFrame')
  const disconnectIntersection = vi.fn()
  const disconnectResize = vi.fn()
  let showHero
  vi.stubGlobal('IntersectionObserver', class {
    constructor(callback) { showHero = () => callback([{ isIntersecting: true }]) }
    observe() {}
    disconnect = disconnectIntersection
  })
  vi.stubGlobal('ResizeObserver', class {
    observe() {}
    disconnect = disconnectResize
  })
  const { unmount } = render(<StrictMode><Hero /></StrictMode>)
  const headline = screen.getByRole('heading', { level: 1 })
  expect(headline.style.transform).not.toBe('')
  const scheduledBefore = request.mock.calls.length
  showHero()
  showHero()
  expect(request).toHaveBeenCalledTimes(scheduledBefore + 1)
  unmount()
  expect(cancel).toHaveBeenCalledWith(789)
  expect(disconnectIntersection).toHaveBeenCalledTimes(2)
  expect(disconnectResize).toHaveBeenCalledTimes(2)
  expect(headline.style.transform).toBe('')
})
