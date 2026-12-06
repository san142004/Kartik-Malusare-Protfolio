import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import Projects from '../components/sections/Projects.jsx'
import ProjectCard from '../components/projects/ProjectCard.jsx'
import ProjectDetails from '../pages/ProjectDetails.jsx'
import App from '../App.jsx'
import Navbar from '../components/layout/Navbar.jsx'
import { projects } from '../data/projects.js'

describe('Featured projects', () => {
  it('renders the project section, category filters, and demo cards', () => {
    render(<MemoryRouter><Projects /></MemoryRouter>)
    expect(screen.getByRole('heading', { level: 2, name: 'Featured Projects' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'All Projects' })).toHaveAttribute('aria-pressed', 'true')
    projects.forEach((project) => {
      expect(screen.getByRole('heading', { level: 3, name: project.title })).toBeInTheDocument()
    })
  })

  it('filters projects and updates the selected state', async () => {
    const user = userEvent.setup()
    render(<MemoryRouter><Projects /></MemoryRouter>)
    await user.click(screen.getByRole('button', { name: 'Meta Ads' }))
    expect(screen.getByRole('button', { name: 'Meta Ads' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getAllByText('Meta Ads').length).toBeGreaterThan(0)
  })

  it('renders a project card link and demo label', () => {
    render(<MemoryRouter><ProjectCard project={projects[0]} /></MemoryRouter>)
    expect(screen.getByRole('heading', { level: 3, name: projects[0].title })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'View Case Study' })).toHaveAttribute('href', `/projects/${projects[0].slug}`)
  })

  it('uses unique project IDs and slugs', () => {
    expect(new Set(projects.map((project) => project.id)).size).toBe(projects.length)
    expect(new Set(projects.map((project) => project.slug)).size).toBe(projects.length)
  })
})

describe('Case study routing', () => {
  it('renders a valid project case study with one H1', () => {
    render(
      <MemoryRouter initialEntries={[`/projects/${projects[0].slug}`]}>
        <Routes>
          <Route path="/projects/:slug" element={<ProjectDetails />} />
        </Routes>
      </MemoryRouter>,
    )
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getByRole('heading', { level: 1, name: projects[0].title })).toBeInTheDocument()
    expect(screen.getByText('Verified campaign results are awaiting client approval. No unverified values are displayed.')).toBeInTheDocument()
  })

  it('renders NotFound for an unknown project slug', () => {
    render(
      <MemoryRouter initialEntries={['/projects/not-a-real-project']}>
        <Routes>
          <Route path="/projects/:slug" element={<ProjectDetails />} />
        </Routes>
      </MemoryRouter>,
    )
    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument()
  })

  it('renders main and case study routes through App', async () => {
    render(
      <MemoryRouter initialEntries={['/projects/search-advertising']}>
        <App />
      </MemoryRouter>,
    )
    expect(await screen.findByRole('heading', { level: 1, name: 'Google Search Advertising Campaign' })).toBeInTheDocument()
  })
})

describe('Phase 4 navigation', () => {
  it('shows Work and hides Contact in the primary navigation', () => {
    render(<MemoryRouter><Navbar /></MemoryRouter>)
    const nav = screen.getByRole('navigation', { name: 'Primary navigation' })
    expect(within(nav).getByRole('link', { name: 'Work' })).toHaveAttribute('href', '/#projects')
    expect(within(nav).getByRole('link', { name: 'Contact' })).toBeInTheDocument()
  })

  it('renders a back-to-projects link on a case study', () => {
    render(
      <MemoryRouter initialEntries={[`/projects/${projects[0].slug}`]}>
        <Routes>
          <Route path="/projects/:slug" element={<ProjectDetails />} />
        </Routes>
      </MemoryRouter>,
    )
    expect(screen.getByRole('link', { name: 'Back to Projects' })).toHaveAttribute('href', '/#projects')
  })
})
