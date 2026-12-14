import { afterEach } from 'vitest'
import { StrictMode } from 'react'
import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import Certifications from '../components/sections/Certifications.jsx'
import CertificateCard from '../components/ui/CertificateCard.jsx'
import Contact from '../components/sections/Contact.jsx'
import Education from '../components/sections/Education.jsx'
import Footer from '../components/layout/Footer.jsx'
import SocialLinks from '../components/ui/SocialLinks.jsx'
import { certifications } from './credentialFixtures.js'
import { profile } from '../data/profile.js'

afterEach(() => vi.restoreAllMocks())

it('shows demo status for every credential and handles an empty gallery', () => {
  const { rerender } = render(<Certifications items={certifications} />)
  expect(screen.getAllByText('Illustrative demo')).toHaveLength(certifications.length)
  expect(screen.getAllByRole('article')).toHaveLength(4)
  rerender(<Certifications items={[]} />)
  expect(screen.queryByRole('region')).toBeNull()
})

it('shows an image failure state and suppresses unapproved demo verification and download links', () => {
  const fixture = { ...certifications[0], credentialUrl: 'https://example.com/credential', pdfPath: '/certificate.pdf' }
  render(<CertificateCard certificate={fixture} />)
  fireEvent.error(screen.getByRole('img'))
  expect(screen.getByText('Certificate preview unavailable.')).toBeVisible()
  expect(screen.queryByRole('link')).toBeNull()
  fireEvent.click(screen.getByRole('button', { name: 'View Certificate' }))
  expect(within(screen.getByRole('dialog')).queryByRole('link')).toBeNull()
})

it('traps focus, restores the trigger and unlocks scrolling in StrictMode', async () => {
  const user = userEvent.setup()
  const fixture = {
    ...certifications[0], isDemo: false, credentialUrl: 'https://example.com/credential',
    pdfPath: '/certificates/credential.pdf', credentialId: 'TEST-01',
  }
  render(<StrictMode><CertificateCard certificate={fixture} /></StrictMode>)
  expect(screen.getByText('TEST-01')).toBeVisible()
  const trigger = screen.getByRole('button', { name: 'View Certificate' })
  await user.click(trigger)
  const preview = within(screen.getByRole('dialog', { name: fixture.title }))
  const close = preview.getByRole('button', { name: 'Close certificate preview' })
  const pdf = preview.getByRole('link', { name: 'Download certificate PDF' })
  expect(close).toHaveFocus()
  expect(document.body.style.overflow).toBe('hidden')
  expect(preview.getByRole('link', { name: 'Verify Credential' })).toHaveAttribute('rel', 'noopener noreferrer')
  await user.tab({ shift: true })
  expect(pdf).toHaveFocus()
  await user.tab()
  expect(close).toHaveFocus()
  await user.keyboard('{Escape}')
  expect(screen.queryByRole('dialog')).toBeNull()
  expect(trigger).toHaveFocus()
  expect(document.body.style.overflow).toBe('')
  await user.click(trigger)
  await user.click(screen.getByRole('button', { name: 'Close certificate preview' }))
  expect(trigger).toHaveFocus()
})

it('rejects unsafe credential URLs and PDFs even when the record is not a demo', () => {
  const fixture = { ...certifications[0], isDemo: false, credentialUrl: 'javascript:alert(1)', pdfPath: '//example.com/file.pdf' }
  render(<CertificateCard certificate={fixture} />)
  fireEvent.click(screen.getByRole('button', { name: 'View Certificate' }))
  expect(screen.queryByRole('link')).toBeNull()
})

it('keeps long academic titles readable in semantic rows and omits missing dates', () => {
  const longTitle = 'An extended academic qualification and specialization name'
  const { rerender } = render(<Education items={[{ id: 'academic', qualification: longTitle, isDemo: true }]} />)
  expect(screen.getByRole('list')).toBeVisible()
  expect(screen.getByRole('heading', { name: longTitle })).toBeVisible()
  expect(screen.getByText('Demo')).toBeVisible()
  expect(screen.queryByText(/Passing year/)).toBeNull()
  rerender(<Education items={[]} />)
  expect(screen.queryByRole('region')).toBeNull()
})

it('renders only valid contact links and the configured local PDF', () => {
  render(<Contact content={{
    ...profile, email: 'person@example.com', phone: 'tel:+1 (555) 010-1234',
    location: 'Example City', resumePath: '/resume/profile.pdf',
    socialLinks: { linkedin: 'https://example.com/professional', instagram: 'javascript:alert(1)' },
  }} />)
  expect(screen.getByRole('link', { name: /person@example.com/ })).toHaveAttribute('href', 'mailto:person@example.com')
  expect(screen.getByRole('link', { name: /555/ })).toHaveAttribute('href', 'tel:+15550101234')
  expect(screen.getByText('Example City')).toBeVisible()
  expect(screen.getByRole('link', { name: 'LinkedIn Kartik Malusare' })).toHaveAttribute('rel', 'noopener noreferrer')
  expect(screen.queryByRole('link', { name: /Instagram/ })).toBeNull()
  expect(screen.getByRole('link', { name: 'Download CV' })).toHaveAttribute('download')
})

it('keeps the demo notice and omits unsafe contact details, socials and resume', () => {
  render(<Contact content={{ ...profile, location: '', portfolioUrl: '', email: 'user@example.com?x=y', phone: 'tel:++12',
    socialLinks: { linkedin: 'https://trusted.example@unapproved.example/' }, resumePath: '/resume/../file.pdf' }} />)
  expect(screen.queryByRole('link')).toBeNull()
  expect(screen.getByText(/approved professional contact information has not been provided/i)).toBeVisible()
})

it('supports approved additional professional platforms and hides empty social groups', () => {
  const { rerender } = render(<SocialLinks links={{ portfolio: 'https://example.com/work', email: 'mailto:user@example.com' }} />)
  expect(screen.getByRole('link', { name: 'Visit portfolio profile' })).toBeVisible()
  expect(screen.getByRole('link', { name: 'Send email' })).not.toHaveAttribute('target')
  rerender(<SocialLinks links={{ linkedin: 'tel:123' }} />)
  expect(screen.queryByRole('group')).toBeNull()
})

it('keeps a long footer name readable and the repeated wordmark decorative', () => {
  const name = 'An Extended Placeholder Portfolio Name'
  const { container } = render(<MemoryRouter initialEntries={['/projects/webinar-leads']}>
    <Footer content={{ ...profile, name }} />
  </MemoryRouter>)
  const footer = within(screen.getByRole('contentinfo'))
  expect(footer.getByRole('link', { name: profile.initials + ' ' + name })).toHaveAttribute('href', '/#home')
  expect(footer.getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '/#contact')
  expect(container.querySelector('.signature-footer__wordmark')).toHaveAttribute('aria-hidden', 'true')
  expect(container.querySelector('.signature-footer__wordmark')).toHaveTextContent(name)
})
