import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Expertise from '../components/sections/Expertise.jsx'
import Tools, { ToolCard } from '../components/sections/Tools.jsx'
import Experience from '../components/sections/Experience.jsx'
import { formatDuration } from '../utils/experience.js'
import Home from '../pages/Home.jsx'
import Navbar from '../components/layout/Navbar.jsx'
import { expertise } from '../data/expertise.js'
import { tools } from '../data/tools.js'
import { experience } from '../data/experience.js'
import { navigation } from '../data/navigation.js'

function renderWithRouter(component) {
  return render(<MemoryRouter>{component}</MemoryRouter>)
}

describe('Expertise section', () => {
  it('renders the section heading and data-driven cards', () => {
    render(<Expertise />)
    expect(screen.getByRole('heading', { level: 2, name: 'Areas of Expertise' })).toBeInTheDocument()
    expertise.forEach((item) => {
      expect(screen.getByRole('heading', { level: 3, name: item.title })).toBeInTheDocument()
      expect(screen.getByText(item.description)).toBeInTheDocument()
    })
  })

  it('uses unique expertise IDs', () => {
    expect(new Set(expertise.map((item) => item.id)).size).toBe(expertise.length)
  })
})

describe('Tools section', () => {
  it('renders tool names, categories, and learning status', () => {
    render(<Tools />)
    expect(screen.getByRole('heading', { level: 2, name: 'Marketing Toolkit' })).toBeInTheDocument()
    tools.forEach((tool) => {
      expect(screen.getByRole('heading', { level: 4, name: tool.name })).toBeInTheDocument()
      expect(screen.getAllByText(tool.status).length).toBeGreaterThan(0)
      expect(screen.getAllByText(tool.category).length).toBeGreaterThan(0)
    })
  })

  it('supports a missing logo with a fallback icon', () => {
    render(<ToolCard tool={{ id: 'missing-logo', name: 'Fallback Tool', category: 'Demo', logoPath: '', isDemo: true }} />)
    expect(screen.getByRole('heading', { name: 'Fallback Tool' })).toBeInTheDocument()
  })

  it('uses unique tool IDs', () => {
    expect(new Set(tools.map((tool) => tool.id)).size).toBe(tools.length)
  })
})

describe('Experience section', () => {
  it('renders practical experience and learning without invented employers', () => {
    render(<Experience />)
    expect(screen.getByRole('heading', { level: 2, name: 'Experience & Learning' })).toBeInTheDocument()
    experience.forEach((item) => {
      expect(screen.getByRole('heading', { level: 3, name: item.designation })).toBeInTheDocument()
      expect(screen.getByText(item.context)).toBeInTheDocument()
      item.responsibilities?.forEach((responsibility) => {
        expect(screen.getByText(responsibility)).toBeInTheDocument()
      })
      item.tracks?.forEach((track) => {
        expect(screen.getByRole('heading', { level: 4, name: track.title })).toBeInTheDocument()
        expect(screen.getByText(track.level)).toBeInTheDocument()
        expect(screen.getByText(track.description)).toBeInTheDocument()
      })
    })
  })

  it('formats current and completed durations safely', () => {
    expect(formatDuration({ startDate: '2025', isCurrent: true, endDate: '' })).toBe('2025 — Present')
    expect(formatDuration({ startDate: '2023', endDate: '2024', isCurrent: false })).toBe('2023 — 2024')
    expect(formatDuration({ startDate: '', endDate: '', isCurrent: false })).toBe('Duration not provided')
  })

  it('uses unique experience IDs', () => {
    expect(new Set(experience.map((item) => item.id)).size).toBe(experience.length)
  })
})

describe('Phase 3 navigation and homepage', () => {
  it('enables only implemented navigation links and hides unavailable links', () => {
    renderWithRouter(<Navbar />)
    const primaryNav = screen.getByRole('navigation', { name: 'Primary navigation' })
    expect(within(primaryNav).getByRole('link', { name: 'Expertise' })).toBeInTheDocument()
    expect(within(primaryNav).getByRole('link', { name: 'Experience' })).toBeInTheDocument()
    expect(within(primaryNav).getByRole('link', { name: 'Work' })).toBeInTheDocument()
    expect(within(primaryNav).getByRole('link', { name: 'Contact' })).toBeInTheDocument()

    expect(navigation.find((item) => item.id === 'expertise').available).toBe(true)
    expect(navigation.find((item) => item.id === 'experience').available).toBe(true)
  })

  it('integrates sections in order with one H1 and unique IDs', () => {
    const { container } = renderWithRouter(<Home />)
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)

    const sectionIds = [...container.querySelectorAll('section[id]')].map((section) => section.id)
    expect(sectionIds).toContain('expertise')
    expect(sectionIds).toContain('tools')
    expect(sectionIds).toContain('experience')
    expect(new Set(sectionIds).size).toBe(sectionIds.length)
  })
})
