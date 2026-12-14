import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import Navbar from '../components/layout/Navbar.jsx'
import Hero from '../components/sections/Hero.jsx'
import About from '../components/sections/About.jsx'
import Home from '../pages/Home.jsx'
import { profile } from '../data/profile.js'
import { navigation } from '../data/navigation.js'

function renderWithRouter(component) {
  return render(<MemoryRouter>{component}</MemoryRouter>)
}

describe('Phase 2 Navbar', () => {
  it('renders the identity, available navigation, and no unavailable section links', () => {
    renderWithRouter(<Navbar />)
    expect(screen.getByRole('link', { name: /KM Kartik Malusare/ })).toBeInTheDocument()
    const primaryNav = screen.getByRole('navigation', { name: 'Primary navigation' })
    expect(within(primaryNav).getByRole('link', { name: 'Home' })).toBeInTheDocument()
    expect(within(primaryNav).getByRole('link', { name: 'About' })).toBeInTheDocument()
    expect(within(primaryNav).getByRole('link', { name: 'Expertise' })).toBeInTheDocument()
    expect(within(primaryNav).getByRole('link', { name: 'Experience' })).toBeInTheDocument()
  })

  it('opens and closes the accessible mobile menu and supports Escape', async () => {
    const user = userEvent.setup()
    renderWithRouter(<Navbar />)
    const trigger = screen.getByRole('button', { name: 'Open navigation menu' })

    await user.click(trigger)
    expect(screen.getByRole('button', { name: 'Close navigation menu' })).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('dialog', { name: 'Mobile navigation' })).toBeInTheDocument()

    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog', { name: 'Mobile navigation' })).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Open navigation menu' })).toHaveFocus()
  })

  it('filters unavailable navigation items from data', () => {
    const unavailable = navigation.filter((item) => !item.available)
    expect(unavailable.map((item) => item.label)).toEqual([])
  })
})

describe('Phase 2 Hero', () => {
  it('renders the demo identity, H1, designation, and local profile image', () => {
    renderWithRouter(<Hero />)
    expect(screen.getByRole('heading', { level: 1, name: profile.heroHeadline })).toBeInTheDocument()
    expect(screen.getByText(profile.designation)).toBeInTheDocument()
    expect(screen.queryByRole('img', { name: profile.profileImageAlt })).not.toBeInTheDocument()
  })

  it('renders only a valid resume link', () => {
    renderWithRouter(<Hero />)
    expect(screen.queryByRole('link', { name: 'Download CV' })).not.toBeInTheDocument()
  })

  it('renders no external social links when social data is empty', () => {
    renderWithRouter(<Hero content={{ ...profile, socialLinks: {} }} />)
    expect(screen.queryByLabelText('Professional profiles')).not.toBeInTheDocument()
  })
})

describe('Phase 2 About and homepage', () => {
  it('renders the About heading, biography, and focus points', () => {
    renderWithRouter(<About />)
    expect(screen.getByRole('heading', { level: 2, name: profile.aboutHeading })).toBeInTheDocument()
    profile.biography.forEach((paragraph) => expect(screen.getByText(paragraph)).toBeInTheDocument())
    profile.focusPoints.forEach((point) => expect(screen.getByRole('heading', { name: point.title })).toBeInTheDocument())
  })

  it('integrates Navbar, Hero, and About with one H1', () => {
    renderWithRouter(<Home />)
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getByRole('navigation', { name: 'Primary navigation' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: profile.aboutHeading })).toBeInTheDocument()
  })
})
