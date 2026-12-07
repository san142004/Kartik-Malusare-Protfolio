import { fireEvent, render, screen } from '@testing-library/react'
import { Target } from 'lucide-react'
import Badge from '../components/ui/Badge.jsx'
import Button from '../components/ui/Button.jsx'
import Card from '../components/ui/Card.jsx'
import Monogram from '../components/ui/Monogram.jsx'
import PremiumIcon from '../components/ui/PremiumIcon.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'

describe('Phase 6B.1 design system', () => {
  it('keeps decorative icons hidden and gives meaningful icons an accessible name', () => {
    const { rerender } = render(<PremiumIcon icon={Target} />)
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
    expect(document.querySelector('.premium-icon')).toHaveAttribute('aria-hidden', 'true')

    rerender(<PremiumIcon icon={Target} label="Campaign strategy" />)
    expect(screen.getByRole('img', { name: 'Campaign strategy' })).toBeInTheDocument()
  })

  it('uses supplied initials and derives a fallback monogram from profile name', () => {
    render(
      <>
        <Monogram initials="DM" name="Demo Marketer" />
        <Monogram initials="" name="Kartik Malusare" />
      </>,
    )
    expect(screen.getByText('DM')).toBeInTheDocument()
    expect(screen.getByText('KM')).toBeInTheDocument()
  })

  it('supports split editorial headings and accented title words', () => {
    render(
      <SectionHeading
        number="02"
        eyebrow="Expertise"
        title="Areas of digital expertise"
        accentWords={['digital']}
        description="A supporting editorial description."
        layout="split"
      />,
    )
    expect(screen.getByRole('heading', { name: 'Areas of digital expertise' })).toBeInTheDocument()
    expect(document.querySelector('.section-heading')).toHaveClass('section-heading--split')
    expect(screen.getByText('digital')).toHaveClass('section-heading__accent')
  })

  it('preserves established badge variants and adds technical metadata', () => {
    render(
      <>
        <Badge variant="teal">Existing accent</Badge>
        <Badge variant="technical">META / ADS</Badge>
      </>,
    )
    expect(screen.getByText('Existing accent')).toHaveClass('premium-badge--teal')
    expect(screen.getByText('META / ADS')).toHaveClass('premium-badge--technical')
  })

  it('updates spotlight CSS variables without React state and removes pointer listeners on unmount', async () => {
    const originalMatchMedia = window.matchMedia
    window.matchMedia = vi.fn((query) => ({
      matches: query.includes('pointer: fine'),
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }))

    const { unmount } = render(<Card variant="spotlight">Spotlight sample</Card>)
    const card = screen.getByRole('article')
    vi.spyOn(card, 'getBoundingClientRect').mockReturnValue({ width: 100, height: 100, left: 0, top: 0 })
    const removeListener = vi.spyOn(card, 'removeEventListener')

    fireEvent(card, new MouseEvent('pointermove', { clientX: 42, clientY: 28 }))
    await vi.waitFor(() => expect(card.style.getPropertyValue('--spotlight-x')).toBe('42px'))
    expect(card.style.getPropertyValue('--spotlight-y')).toBe('28px')
    expect(card.style.getPropertyValue('--spotlight-opacity')).toBe('1')

    unmount()
    expect(removeListener).toHaveBeenCalledWith('pointermove', expect.any(Function))
    window.matchMedia = originalMatchMedia
  })

  it('exposes premium button variants as semantic actions', () => {
    render(<Button variant="primary" trailingIcon={<span aria-hidden="true">→</span>}>Explore work</Button>)
    expect(screen.getByRole('button', { name: 'Explore work' })).toHaveClass('button--primary')
  })
})
