import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import Reveal from '../components/animations/Reveal.jsx'
import AnimatedBackground from '../components/animations/AnimatedBackground.jsx'
import Projects from '../components/sections/Projects.jsx'
import BackToTop from '../components/ui/BackToTop.jsx'
import Navbar from '../components/layout/Navbar.jsx'
import useReducedMotion from '../hooks/useReducedMotion.js'
import { motion } from '../utils/animationConfig.js'

function ReducedMotionProbe() {
  const reduced = useReducedMotion()
  return <p>{reduced ? 'Reduced motion' : 'Full motion'}</p>
}

describe('Phase 6 animation foundation', () => {
  it('provides centralized motion configuration', () => {
    expect(motion.duration.reveal).toBeGreaterThan(motion.duration.fast)
    expect(motion.stagger).toBeGreaterThan(0)
  })

  it('renders Reveal content even when motion is reduced', () => {
    render(
      <Reveal>
        <p data-reveal-item>Always visible content</p>
      </Reveal>,
    )
    expect(screen.getByText('Always visible content')).toBeInTheDocument()
  })

  it('detects reduced-motion preferences', () => {
    render(<ReducedMotionProbe />)
    expect(screen.getByText('Reduced motion')).toBeInTheDocument()
  })

  it('marks the animated hero background as decorative', () => {
    const { container } = render(<AnimatedBackground />)
    expect(container.firstChild).toHaveAttribute('aria-hidden', 'true')
  })
})

describe('Phase 6 interactions', () => {
  it('keeps project filtering responsive through rapid category switching', async () => {
    const user = userEvent.setup()
    render(<MemoryRouter><Projects /></MemoryRouter>)
    await user.click(screen.getByRole('button', { name: 'Meta Ads' }))
    expect(screen.getByRole('button', { name: 'Meta Ads' })).toHaveAttribute('aria-pressed', 'true')
    await user.click(screen.getByRole('button', { name: 'Analytics' }))
    expect(screen.getByRole('button', { name: 'Analytics' })).toHaveAttribute('aria-pressed', 'true')
    await user.click(screen.getByRole('button', { name: 'All Projects' }))
    expect(screen.getByRole('button', { name: 'All Projects' })).toHaveAttribute('aria-pressed', 'true')
  })

  it('uses immediate scrolling for back-to-top when reduced motion is active', async () => {
    const user = userEvent.setup()
    render(<BackToTop />)
    await user.click(screen.getByRole('button', { name: 'Back to top' }))
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'auto' })
  })

  it('keeps navbar and mobile menu interactions available', async () => {
    const user = userEvent.setup()
    render(<MemoryRouter><Navbar /></MemoryRouter>)
    const trigger = screen.getByRole('button', { name: 'Open navigation menu' })
    await user.click(trigger)
    expect(screen.getByRole('dialog', { name: 'Mobile navigation' })).toBeInTheDocument()
    await user.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('dialog', { name: 'Mobile navigation' })).not.toBeInTheDocument())
  })
})
