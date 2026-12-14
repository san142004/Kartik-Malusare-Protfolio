import { afterEach } from 'vitest'
import { StrictMode, useRef } from 'react'
import { fireEvent, render, screen, within } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import Experience from '../components/sections/Experience.jsx'
import Projects from '../components/sections/FeaturedCampaignWork.jsx'
import ProjectArtwork from '../components/projects/ProjectArtwork.jsx'
import ProjectCard from '../components/projects/ProjectCard.jsx'
import CampaignMetrics from '../components/projects/CampaignMetrics.jsx'
import ProjectGallery from '../components/projects/ProjectGallery.jsx'
import RelatedProjects from '../components/projects/RelatedProjects.jsx'
import ProjectDetails from '../pages/ProjectDetails.jsx'
import useScrollProgress from '../hooks/useScrollProgress.js'
import { gsap } from '../utils/gsap.js'
import { campaigns } from '../data/campaigns.js'
import { projects } from '../data/projects.js'

afterEach(() => vi.restoreAllMocks())

it('keeps the career entries in reverse chronological order, with decorative artwork', () => {
  const experience = ['2025', '2024', '2023'].map((year) => ({
    id: year, startDate: year, designation: 'Role ' + year, graphic: 'research', isDemo: true,
  }))
  const list = experience.slice().reverse()
  const { container, rerender } = render(<Experience items={list} />)
  const timeline = within(screen.getByRole('list', { name: 'Professional experience timeline' }))
  expect(timeline.getAllByRole('heading').map((heading) => heading.textContent)).toEqual(experience.map(({ designation }) => designation))
  expect(container.querySelectorAll('.journey-art[aria-hidden="true"]')).toHaveLength(3)
  expect(screen.getAllByText('Demo role')).toHaveLength(3)
  rerender(<Experience items={[{ id: 'role', designation: 'New role' }]} />)
  expect(screen.getByRole('heading', { name: 'New role' })).toBeVisible()
  expect(screen.getByText('Duration not provided')).toBeVisible()
  rerender(<Experience items={[]} />)
  expect(screen.queryByRole('region')).toBeNull()
})

it('keeps project numbers and selection stable across filters and handles a removed category', () => {
  const view = (items) => <MemoryRouter><Projects items={items} /></MemoryRouter>
  const { container, rerender } = render(view(campaigns))
  expect(container.querySelectorAll('[data-layout="featured"]')).toHaveLength(1)
  fireEvent.click(screen.getByRole('button', { name: 'Lead Generation' }))
  fireEvent.click(screen.getByRole('button', { name: 'Payment Results' }))
  expect(screen.getByRole('button', { name: 'Payment Results' })).toHaveAttribute('aria-pressed', 'true')
  const card = within(screen.getByRole('article'))
  expect(card.getByText('02')).toBeVisible()
  expect(card.getByRole('link', { name: /Webinar Payment Campaign/ })).toHaveAttribute('href', '/campaigns/webinar-payment')
  expect(screen.getByText('1 project shown')).toHaveAttribute('aria-live', 'polite')
  rerender(view(campaigns.slice(0, 1)))
  expect(screen.getByText('No projects are available for this category.')).toBeVisible()
  expect(screen.queryByRole('article')).toBeNull()
})

it('uses a stable artwork fallback and accepts a replacement source', () => {
  const { rerender } = render(<ProjectArtwork project={projects[0]} />)
  fireEvent.error(screen.getByRole('img'))
  expect(screen.getByText('Project artwork unavailable')).toBeVisible()
  rerender(<ProjectArtwork project={projects[1]} />)
  expect(screen.getByRole('img')).toHaveAttribute('src', projects[1].thumbnail)
})

it('keeps verified zero values and omits pending, declined and missing values', () => {
  const metrics = [
    { id: 'zero', verificationStatus: 'verified', label: 'Verified zero', value: 0, unit: '%' },
    { id: 'pending', verificationStatus: 'pending', label: 'Pending', value: 12 },
    { id: 'declined', verificationStatus: 'verified', approved: false, label: 'Declined', value: 42 },
    { id: 'missing', verificationStatus: 'verified', label: 'Missing' },
  ]
  const { rerender } = render(<CampaignMetrics metrics={metrics} />)
  expect(screen.getByText('0%')).toBeVisible()
  expect(screen.queryByText(/Pending|Declined|Missing/)).toBeNull()
  rerender(<CampaignMetrics metrics={metrics} isDemo />)
  expect(screen.queryByText('0%')).toBeNull()
  expect(screen.getByLabelText('Campaign results status')).toBeVisible()
})

it('hides an empty gallery and retains captions when images fail', () => {
  const { rerender } = render(<ProjectGallery />)
  expect(screen.queryByRole('figure')).toBeNull()
  rerender(<ProjectGallery screenshots={[{ src: '/missing.webp', alt: 'Approved creative', caption: 'Campaign creative' }]} />)
  fireEvent.error(screen.getByRole('img', { name: 'Approved creative' }))
  expect(screen.getByText('Image unavailable')).toBeVisible()
  expect(screen.getByText('Campaign creative')).toBeVisible()
})

it.each(projects)('renders the editorial content, alternative and metadata for $slug', (project) => {
  render(<MemoryRouter initialEntries={['/projects/' + project.slug]}><Routes>
    <Route path="/projects/:slug" element={<ProjectDetails />} />
  </Routes></MemoryRouter>)
  expect(screen.getByRole('heading', { level: 1, name: project.title })).toBeVisible()
  expect(screen.getByText(project.overview)).toBeVisible()
  expect(within(screen.getByLabelText('Project information')).getByText(project.date)).toBeVisible()
  if (project.slug === 'webinar-leads') {
    const results = within(screen.getByRole('group', { name: /reported results/ }))
    const names = [
      'Leads 156', 'Cost per lead ₹17.40', 'Amount spent ₹2,714.35', 'Impressions 45,901', 'Reach 38,123', 'Frequency 1.20',
    ]
    expect(results.getAllByRole('button')).toHaveLength(names.length)
    names.forEach((name) => expect(results.getByRole('button', { name })).toBeVisible())
    const frequency = results.getByRole('button', { name: 'Frequency 1.20' })
    fireEvent.click(frequency)
    expect(frequency).toHaveAttribute('aria-pressed', 'true')
    expect(results.getByText(/Average number of impressions/)).toBeVisible()
  } else {
    expect(screen.queryByRole('group', { name: /reported results/ })).toBeNull()
  }
  const related = within(screen.getByRole('region', { name: 'Next Project' }))
  expect(related.getAllByRole('link')).toHaveLength(1)
  expect(related.queryByRole('link', { name: 'View Case Study: ' + project.title })).toBeNull()
  expect(screen.queryByRole('heading', { name: 'Project Gallery' })).toBeNull()
})

it('omits related navigation when no alternatives exist', () => {
  render(<MemoryRouter><RelatedProjects current={projects[0]} items={[projects[0]]} /></MemoryRouter>)
  expect(screen.queryByRole('region')).toBeNull()
})

it('cleans up magnetic arrow pointer listeners when a project card unmounts', () => {
  const mediaQueries = []
  vi.spyOn(window, 'matchMedia').mockImplementation((query) => {
    const media = {
      matches: !query.includes('prefers-reduced-motion'),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }
    mediaQueries.push({ query, media })
    return media
  })

  const { container, unmount } = render(<MemoryRouter><ProjectCard project={projects[0]} /></MemoryRouter>)
  const arrow = container.querySelector('.showcase-link__icon')
  const removeArrowListener = vi.spyOn(arrow, 'removeEventListener')
  const removeWindowListener = vi.spyOn(window, 'removeEventListener')
  unmount()

  expect(removeArrowListener).toHaveBeenCalledWith('pointermove', expect.any(Function))
  expect(removeArrowListener).toHaveBeenCalledWith('pointerleave', expect.any(Function))
  expect(mediaQueries.find(({ query }) => query.includes('(min-width: 900px)')).media.removeEventListener)
    .toHaveBeenCalledWith('change', expect.any(Function))
  expect(removeWindowListener).toHaveBeenCalledWith('blur', expect.any(Function))
})

function ProgressProbe() {
  const region = useRef(null)
  const bar = useRef(null)
  useScrollProgress(region, bar, 'top top', 'bottom bottom')
  return <div ref={region}><span ref={bar} /></div>
}

it('cleans up scroll progress contexts through StrictMode remounts', () => {
  vi.spyOn(window, 'matchMedia').mockImplementation(() => ({
    matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn(),
  }))
  const contexts = vi.spyOn(gsap, 'context')
  const { unmount } = render(<StrictMode><ProgressProbe /></StrictMode>)
  const [first, second] = contexts.mock.results.map(({ value }) => value)
  expect(first.isReverted).toBe(true)
  expect(second.isReverted).toBe(false)
  unmount()
  expect(second.isReverted).toBe(true)
})
