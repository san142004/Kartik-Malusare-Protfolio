import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import Certifications from '../components/sections/Certifications.jsx'
import CertificateCard from '../components/ui/CertificateCard.jsx'
import Education from '../components/sections/Education.jsx'
import Contact from '../components/sections/Contact.jsx'
import Footer from '../components/layout/Footer.jsx'
import Navbar from '../components/layout/Navbar.jsx'
import Home from '../pages/Home.jsx'
import ProjectDetails from '../pages/ProjectDetails.jsx'
import { certifications } from './credentialFixtures.js'
import { education } from '../data/education.js'
import { navigation } from '../data/navigation.js'

describe('Phase 5 certifications', () => {
  it('renders the section heading and illustrative certificate cards', () => {
    render(<MemoryRouter><Certifications items={certifications} /></MemoryRouter>)
    expect(screen.getByRole('heading', { level: 2, name: 'Certifications & Achievements' })).toBeInTheDocument()
    certifications.forEach((certificate) => {
      expect(screen.getByRole('heading', { level: 3, name: certificate.title })).toBeInTheDocument()
    })
  })

  it('opens and closes an accessible certificate preview', async () => {
    const user = userEvent.setup()
    render(<MemoryRouter><CertificateCard certificate={certifications[0]} /></MemoryRouter>)
    const trigger = screen.getByRole('button', { name: 'View Certificate' })
    await user.click(trigger)
    expect(screen.getByRole('dialog', { name: certifications[0].title })).toBeInTheDocument()
    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog', { name: certifications[0].title })).not.toBeInTheDocument()
  })

  it('does not render a credential link for unapproved demo URLs', () => {
    render(<MemoryRouter><CertificateCard certificate={certifications[0]} /></MemoryRouter>)
    expect(screen.queryByRole('link', { name: 'Verify Credential' })).not.toBeInTheDocument()
  })
})

describe('Phase 5 education', () => {
  it('renders education and optional data safely', () => {
    render(<MemoryRouter><Education /></MemoryRouter>)
    expect(screen.getByRole('heading', { level: 2, name: 'Academic Background' })).toBeInTheDocument()
    education.forEach((item) => {
      expect(screen.getByRole('heading', { level: 3, name: item.qualification })).toBeInTheDocument()
      expect(screen.getByText('Passing year ' + item.passingYear)).toBeVisible()
      if (item.institution) expect(screen.getByText(item.institution)).toBeInTheDocument()
    })
  })
})

describe('Phase 5 contact and footer', () => {
  it('renders a demo notice when contact and social data are unavailable', () => {
    render(<MemoryRouter><Contact content={{}} /></MemoryRouter>)
    expect(screen.getByText(/approved professional contact information has not been provided/i)).toBeInTheDocument()
  })

  it('renders the footer profile and dynamic navigation', () => {
    render(<MemoryRouter><Footer /></MemoryRouter>)
    const footer = screen.getByRole('contentinfo')
    expect(within(footer).getByText(/All rights reserved/)).toBeInTheDocument()
    expect(within(footer).getByRole('navigation', { name: 'Footer navigation' })).toBeInTheDocument()
  })

  it('renders an accessible back-to-top control', () => {
    render(<MemoryRouter><Footer /></MemoryRouter>)
    expect(screen.getByRole('button', { name: 'Back to top' })).toBeInTheDocument()
  })
})

describe('Phase 5 navigation and integration', () => {
  it('enables Contact and keeps final homepage navigation available', () => {
    render(<MemoryRouter><Navbar /></MemoryRouter>)
    const nav = screen.getByRole('navigation', { name: 'Primary navigation' })
    expect(within(nav).getByRole('link', { name: 'Contact' })).toBeInTheDocument()
    expect(navigation.find((item) => item.id === 'contact').available).toBe(true)
  })

  it('integrates all Phase 5 sections in the homepage with one H1', () => {
    const { container } = render(<MemoryRouter><Home /></MemoryRouter>)
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    const ids = [...container.querySelectorAll('section[id]')].map((section) => section.id)
    expect(ids).not.toContain('certifications')
    ;['education', 'contact'].forEach((id) => expect(ids).toContain(id))
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('renders the shared footer on a valid case study page', () => {
    render(
      <MemoryRouter initialEntries={['/projects/webinar-leads']}>
        <Routes>
          <Route path="/projects/:slug" element={<ProjectDetails />} />
        </Routes>
      </MemoryRouter>,
    )
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })
})
