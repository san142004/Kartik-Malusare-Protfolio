import { afterEach } from 'vitest'
import { StrictMode } from 'react'
import { fireEvent, render, screen, within } from '@testing-library/react'
import About from '../components/sections/About.jsx'
import Expertise from '../components/sections/Expertise.jsx'
import Tools, { ToolCard } from '../components/sections/Tools.jsx'
import { profile } from '../data/profile.js'
import { expertise } from '../data/expertise.js'
import { tools } from '../data/tools.js'
import { gsap, ScrollTrigger } from '../utils/gsap.js'

afterEach(() => vi.restoreAllMocks())

it('keeps the biography, ordered professional focus list, and portrait alternative', () => {
  const portrait = {
    ...profile,
    aboutImage: '/portrait.webp',
    aboutImageAlt: 'Profile portrait',
    aboutImageWidth: 640,
    aboutImageHeight: 640,
  }
  render(<About content={portrait} />)
  profile.biography.forEach((paragraph) => expect(screen.getByText(paragraph)).toBeVisible())
  const focus = within(screen.getByRole('list', { name: 'Professional focus' }))
  expect(focus.getAllByRole('heading').map((heading) => heading.textContent)).toEqual(profile.focusPoints.map(({ title }) => title))
  expect(screen.getByRole('img', { name: portrait.aboutImageAlt })).toHaveAttribute('width', '640')
})

it('hides a broken portrait when no fallback is supplied', () => {
  render(<About content={{ ...profile, aboutImage: '/broken.webp', aboutImageAlt: 'Replacement portrait' }} />)
  fireEvent.error(screen.getByRole('img', { name: 'Replacement portrait' }))
  expect(screen.queryByRole('img')).toBeNull()
})

it('renders four distinct decorative expertise illustrations in data order', () => {
  const { container } = render(<Expertise />)
  expect(screen.getAllByRole('heading', { level: 3 }).map((heading) => heading.textContent)).toEqual(expertise.map(({ title }) => title))
  const graphics = [...container.querySelectorAll('.expertise-art[aria-hidden="true"]')]
  expect(graphics).toHaveLength(4)
  expect(new Set(graphics.map((graphic) => graphic.innerHTML)).size).toBe(4)
  expect(screen.queryByRole('button')).not.toBeInTheDocument()
})

it('falls back safely for missing and prototype-named graphic and icon identifiers', () => {
  const { container } = render(<Expertise items={[
    { id: 'new', title: 'New practice', description: 'Description', graphic: 'constructor', icon: 'constructor' },
    { id: 'other', title: 'Another practice', description: 'Description' },
  ]} />)
  const graphics = [...container.querySelectorAll('.expertise-art')]
  expect(graphics).toHaveLength(2)
  expect(graphics[0].innerHTML).toBe(graphics[1].innerHTML)
})

it('omits empty expertise and tool sections', () => {
  render(<><Expertise items={[]} /><Tools items={[]} /></>)
  expect(screen.queryByRole('region')).not.toBeInTheDocument()
})

it('exposes named tools in category groups with no additional controls', () => {
  render(<Tools />)
  const categories = within(screen.getByRole('list', { name: 'Tool categories' }))
  expect(categories.getAllByRole('heading', { level: 4 })).toHaveLength(tools.length)
  tools.forEach(({ name }) => expect(categories.getByRole('heading', { name })).toBeVisible())
  expect(categories.queryByRole('heading', { name: 'Canva' })).not.toBeInTheDocument()
  expect(categories.queryByRole('heading', { name: 'TikTok Ads' })).not.toBeInTheDocument()
  expect(categories.getByRole('heading', { name: 'CapCut' })).toBeVisible()
  expect(categories.getByRole('heading', { name: 'LinkedIn Ads' })).toBeVisible()
  expect(categories.queryByRole('button')).not.toBeInTheDocument()
})

it('replaces a failed tool logo with a decorative icon without changing its name', () => {
  const { container } = render(<ToolCard tool={{ ...tools[0], logoPath: '/missing.svg' }} />)
  fireEvent.error(container.querySelector('img'))
  expect(container.querySelector('img')).toBeNull()
  expect(container.querySelector('.premium-icon')).toHaveAttribute('aria-hidden', 'true')
  expect(screen.getByRole('heading', { name: tools[0].name })).toBeVisible()
})

it('does not start section animations or pointer lighting under reduced motion', () => {
  const create = vi.spyOn(ScrollTrigger, 'create')
  render(<><About /><Expertise /><Tools /></>)
  const card = screen.getAllByRole('article')[0]
  fireEvent(card, new MouseEvent('pointermove', { clientX: 32, clientY: 16 }))
  expect(card.style.getPropertyValue('--spotlight-opacity')).toBe('')
  expect(create).not.toHaveBeenCalled()
})

it('reverts the section trigger through StrictMode remount and final unmount', () => {
  vi.spyOn(window, 'matchMedia').mockImplementation(() => ({
    matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn(),
  }))
  const create = vi.spyOn(ScrollTrigger, 'create')
  const createContext = vi.spyOn(gsap, 'context')
  const { unmount } = render(<StrictMode><Expertise /></StrictMode>)
  expect(create).toHaveBeenCalledTimes(2)
  const contexts = createContext.mock.results.map(({ value }) => value)
  expect(contexts[0].isReverted).toBe(true)
  expect(contexts[1].isReverted).toBe(false)
  unmount()
  expect(contexts[1].isReverted).toBe(true)
})

it('starts continuous orbit rotation when motion is allowed and cleans up on unmount', () => {
  vi.spyOn(window, 'matchMedia').mockImplementation(() => ({
    matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn(),
  }))
  const fromTo = vi.spyOn(gsap, 'fromTo')
  const { unmount } = render(<StrictMode><Tools /></StrictMode>)
  expect(fromTo).toHaveBeenCalled()
  const tweens = fromTo.mock.results.map(({ value }) => value)
  expect(tweens.some((tween) => tween.vars?.repeat === -1)).toBe(true)
  expect(screen.getByRole('button', { name: /CapCut/i })).toBeVisible()
  expect(screen.getByRole('button', { name: /LinkedIn Ads/i })).toBeVisible()
  unmount()
  expect(tweens.every((tween) => tween._killed || tween.progress() === 0 || !tween.isActive())).toBe(true)
})
