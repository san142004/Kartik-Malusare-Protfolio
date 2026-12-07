import { afterEach } from 'vitest'
import { StrictMode } from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import Hero from '../components/sections/Hero.jsx'
import { profile } from '../data/profile.js'

afterEach(() => vi.restoreAllMocks())

it('renders long content with one heading and accessible section actions', () => {
  const name = 'A portfolio owner with a much longer display name'
  const headline = 'A longer editorial headline with a different ending'
  render(<Hero content={{ ...profile, name, heroHeadline: headline }} />)
  expect(screen.getByText(name)).toBeVisible()
  expect(screen.getByRole('heading', { level: 1, name: headline })).toBeVisible()
  expect(screen.getByRole('link', { name: 'Explore My Work' })).toHaveAttribute('href', '#projects')
  expect(screen.getByRole('link', { name: 'About Me' })).toHaveAttribute('href', '#about')
  expect(screen.getByRole('link', { name: 'Scroll to About Me' })).toHaveAttribute('href', '#about')
})

it('falls back to the local placeholder if the portrait fails and hides the SVG artwork', () => {
  const { container } = render(<Hero content={{ ...profile, profileImage: '/photo.webp', profileImageAlt: 'Client portrait' }} />)
  fireEvent.error(screen.getByRole('img', { name: 'Client portrait' }))
  expect(screen.getByRole('img', { name: profile.profileImageAlt })).toHaveAttribute('src', profile.profileImage)
  expect(container.querySelector('.hero-orbit')).toHaveAttribute('aria-hidden', 'true')
  expect(container.querySelector('.hero-portrait__signal')).toHaveAttribute('aria-hidden', 'true')
})

it.each([null, '//example.com/file.pdf', '/\\example.com/file.pdf'])('omits the unavailable or external CV path %s', (resumePath) => {
  render(<Hero content={{ ...profile, resumePath }} />)
  expect(screen.queryByRole('link', { name: 'Download CV' })).toBeNull()
})

it('retains the download action for a local PDF', () => {
  render(<Hero content={{ ...profile, resumePath: '/resume/portfolio.pdf' }} />)
  expect(screen.getByRole('link', { name: 'Download CV' })).toHaveAttribute('download')
})

it('leaves the heading and spotlight in their static states with reduced motion', () => {
  const { container } = render(<Hero />)
  const hero = container.querySelector('#home')
  fireEvent.pointerMove(hero, { clientX: 200, clientY: 200 })
  expect(hero).not.toHaveAttribute('data-hero-pointer-active')
  expect(screen.getByRole('heading', { level: 1 })).not.toHaveAttribute('style')
})

it('cancels pending pointer work and reverts GSAP styles on StrictMode unmount', () => {
  vi.spyOn(window, 'matchMedia').mockImplementation((query) => ({
    matches: query.includes('pointer: fine'),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }))
  const { container, unmount } = render(<StrictMode><Hero /></StrictMode>)
  const hero = container.querySelector('#home')
  const headline = screen.getByRole('heading', { level: 1 })
  expect(headline.style.transform).not.toBe('')
  const request = vi.spyOn(window, 'requestAnimationFrame').mockReturnValue(789)
  const cancel = vi.spyOn(window, 'cancelAnimationFrame')
  fireEvent.pointerMove(hero)
  expect(request).toHaveBeenCalledTimes(1)
  unmount()
  expect(cancel).toHaveBeenCalledWith(789)
  expect(headline.style.transform).toBe('')
  fireEvent.pointerMove(hero)
  expect(request).toHaveBeenCalledTimes(1)
})
