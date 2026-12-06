import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Container from '../ui/Container.jsx'
import MobileMenu from './MobileMenu.jsx'
import useActiveSection from '../../hooks/useActiveSection.js'
import { navigation } from '../../data/navigation.js'
import { profile } from '../../data/profile.js'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const isCaseStudy = location.pathname.startsWith('/projects/')
  const availableItems = navigation.filter((item) => item.available)
  const activeSection = useActiveSection(
    isCaseStudy ? ['work'] : ['home', 'about', 'expertise', 'tools', 'experience', 'projects', 'certifications', 'education', 'contact'],
    isCaseStudy ? 'work' : 'home',
  )
  const navigationActiveSection = activeSection === 'tools' ? 'expertise' : activeSection

  useEffect(() => {
    const updateScrolled = () => setScrolled(window.scrollY > 16)
    updateScrolled()
    window.addEventListener('scroll', updateScrolled, { passive: true })
    return () => window.removeEventListener('scroll', updateScrolled)
  }, [])

  const resumeAvailable =
    typeof profile.resumePath === 'string' &&
    profile.resumePath.length > 0 &&
    profile.resumePath.startsWith('/')

  return (
    <header
      className={`sticky top-0 z-30 border-b border-white/10 bg-primary text-ivory transition-colors ${
        scrolled ? 'bg-primary/98' : 'bg-primary'
      }`}
    >
      <Container>
        <div className="flex h-18 items-center justify-between">
          <Link
            to="/#home"
            aria-label={`${profile.initials} - ${profile.name}, back to home`}
            className="font-heading text-lg font-bold text-white focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-secondary"
          >
            {profile.initials}
            <span className="ml-1 text-secondary">.</span>
          </Link>

          <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
            {availableItems.map((item) => (
              <Link
                key={item.id}
                to={location.pathname === '/' ? item.href : `/${item.href}`}
                aria-current={navigationActiveSection === item.id ? 'page' : undefined}
                className={`relative min-h-11 py-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-secondary ${
                  navigationActiveSection === item.id ? 'text-secondary' : 'navbar-link text-ivory hover:text-secondary'
                }`}
              >
                {item.label}
                {navigationActiveSection === item.id && (
                  <span className="absolute inset-x-0 bottom-0 h-0.5 bg-secondary" aria-hidden="true" />
                )}
              </Link>
            ))}
          </nav>

          {resumeAvailable ? (
            <a
              href={profile.resumePath}
              download
              className="hidden min-h-11 items-center rounded-sm border border-secondary px-4 py-2 text-sm font-semibold text-secondary md:inline-flex focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-secondary"
            >
              Download CV
            </a>
          ) : (
            <span className="hidden md:block" aria-hidden="true" />
          )}

          <MobileMenu
            items={availableItems}
            activeSection={activeSection}
            open={menuOpen}
            onOpenChange={setMenuOpen}
          />
        </div>
      </Container>
    </header>
  )
}

export default Navbar
