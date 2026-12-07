import { profile } from '../data/profile.js'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import Button from '../components/ui/Button.jsx'
import Container from '../components/ui/Container.jsx'
import Section from '../components/ui/Section.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import Card from '../components/ui/Card.jsx'
import Badge from '../components/ui/Badge.jsx'
import SocialLinks from '../components/ui/SocialLinks.jsx'
import { isSafeUrl } from '../utils/urls.js'
import NotFound from '../pages/NotFound.jsx'
import App from '../App.jsx'

describe('Button', () => {
  it('renders a semantic action button and handles clicks', async () => {
    const user = userEvent.setup()
    const handleClick = vi.fn()
    render(<Button onClick={handleClick}>Continue</Button>)
    await user.click(screen.getByRole('button', { name: 'Continue' }))
    expect(handleClick).toHaveBeenCalledOnce()
  })

  it('supports variants and sizes', () => {
    render(<Button variant="outline" size="lg">Outline action</Button>)
    expect(screen.getByRole('button', { name: 'Outline action' })).toBeInTheDocument()
  })

  it('disables and exposes loading state accessibly', () => {
    render(<Button disabled>Disabled</Button>)
    expect(screen.getByRole('button', { name: 'Disabled' })).toBeDisabled()
    render(<Button loading>Saving</Button>)
    expect(screen.getByRole('button', { name: 'Loading...' })).toBeDisabled()
  })

  it('renders links semantically', () => {
    render(<Button href="/portfolio" trailingIcon={<span aria-hidden="true">→</span>}>View work</Button>)
    expect(screen.getByRole('link', { name: 'View work' })).toHaveAttribute('href', '/portfolio')
  })
})

describe('Layout and content components', () => {
  it('renders Container, Section, and SectionHeading with semantic elements', () => {
    render(
      <Section id="about" variant="soft">
        <Container>
          <SectionHeading eyebrow="About" title="A professional" highlight="profile" />
        </Container>
      </Section>,
    )
    expect(screen.getByRole('heading', { name: 'A professional profile' })).toBeInTheDocument()
  })

  it('renders card and badge content', () => {
    render(
      <Card variant="outline">
        <Badge variant="teal">Meta Ads</Badge>
        <h2>Campaign skill</h2>
      </Card>,
    )
    expect(screen.getByText('Meta Ads')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Campaign skill' })).toBeInTheDocument()
  })

  it('omits missing social links and renders valid links safely', () => {
    render(
      <SocialLinks
        links={{
          linkedin: 'https://www.linkedin.com/company/demo',
          instagram: '',
          email: 'mailto:demo@example.com',
        }}
      />,
    )
    expect(screen.getByRole('link', { name: 'Visit LinkedIn profile' })).toHaveAttribute('rel', 'noopener noreferrer')
    expect(screen.getByRole('link', { name: 'Send email' })).not.toHaveAttribute('target')
  })

  it('validates safe URL protocols', () => {
    expect(isSafeUrl('https://example.com')).toBe(true)
    expect(isSafeUrl('mailto:demo@example.com')).toBe(true)
    expect(isSafeUrl('javascript:alert(1)')).toBe(false)
  })
})

describe('NotFound', () => {
  it('renders a custom page and return navigation', () => {
    render(
      <MemoryRouter>
        <NotFound />
      </MemoryRouter>,
    )
    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Return to portfolio' })).toHaveAttribute('href', '/')
  })

  describe('Routing foundation', () => {
    it('renders the temporary homepage', () => {
      render(
        <MemoryRouter initialEntries={['/']}>
          <App />
        </MemoryRouter>,
      )
      expect(screen.getByRole('heading', { level: 1, name: profile.heroHeadline })).toBeInTheDocument()
    })

    it('renders the custom 404 for unknown paths', () => {
      render(
        <MemoryRouter initialEntries={['/unknown-page']}>
          <App />
        </MemoryRouter>,
      )
      expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument()
    })

    it('renders the development design system route in development', async () => {
      render(
        <MemoryRouter initialEntries={['/dev/design-system']}>
          <App />
        </MemoryRouter>,
      )
      expect(await screen.findByText(/Development preview only/i)).toBeInTheDocument()
    })
  })
})
