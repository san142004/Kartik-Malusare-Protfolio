import { publicAssetUrl, isLocalPdfPath } from '../../utils/urls.js'
import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowDownToLine } from 'lucide-react'
import Container from '../ui/Container.jsx'
import MobileMenu from './MobileMenu.jsx'
import Monogram from '../ui/Monogram.jsx'
import useActiveSection from '../../hooks/useActiveSection.js'
import { navigation } from '../../data/navigation.js'
import { profile } from '../../data/profile.js'

const homeSectionIds = [
  'home',
  'about',
  'expertise',
  'tools',
  'experience',
  'projects',
  'certifications',
  'education',
  'contact',
]
const caseStudySectionIds = ['work']

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const scrolledRef = useRef(false)
  const location = useLocation()
  const isCaseStudy = location.pathname.startsWith('/projects/')
  const availableItems = navigation.filter((item) => item.available)
  const activeSection = useActiveSection(
    isCaseStudy ? caseStudySectionIds : homeSectionIds,
    isCaseStudy ? 'work' : 'home',
  )
  const navigationActiveSection = activeSection === 'tools' ? 'expertise' : activeSection

  useEffect(() => {
    const updateScrolled = () => {
      const nextState = window.scrollY > 20
      if (scrolledRef.current === nextState) return
      scrolledRef.current = nextState
      setScrolled(nextState)
    }

    updateScrolled()
    window.addEventListener('scroll', updateScrolled, { passive: true })
    return () => window.removeEventListener('scroll', updateScrolled)
  }, [])

  const resumeAvailable = isLocalPdfPath(profile.resumePath)

  return (
    <header
      className="sticky top-0 z-30 h-[4.5rem] bg-transparent text-ivory"
    >
      <Container className="flex h-full items-center">
        <div className={`premium-navbar flex h-14 w-full items-center justify-between rounded-2xl px-3 sm:px-5 ${scrolled ? 'premium-navbar--scrolled' : ''}`}>
          <Link
            to="/#home"
            className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-lg text-white focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-secondary"
          >
            <Monogram initials={profile.initials} name={profile.name} decorative={false} />
            <span className="sr-only lg:hidden">{profile.name}</span>
            <span className="hidden font-heading text-xs font-semibold tracking-wide text-ivory lg:inline">
              {profile.name}
            </span>
          </Link>

          <nav className="hidden items-center gap-4 md:flex lg:gap-6" aria-label="Primary navigation">
            {availableItems.map((item) => (
              <Link
                key={item.id}
                to={location.pathname === '/' ? item.href : `/${item.href}`}
                aria-current={
                  navigationActiveSection === item.id
                    ? (isCaseStudy ? 'page' : 'location')
                    : undefined
                }
                className="premium-nav-link rounded-sm px-1 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-secondary"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {resumeAvailable ? (
            <a
              href={publicAssetUrl(profile.resumePath)}
              download
              className="hidden min-h-11 shrink-0 items-center gap-2 rounded-lg border border-white/20 px-3 text-xs font-bold text-luminous transition-colors hover:border-luminous/70 hover:bg-white/5 md:inline-flex focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-secondary"
            >
              <ArrowDownToLine size={15} aria-hidden="true" />
              Resume
            </a>
          ) : (
            <span className="hidden w-2 md:block" aria-hidden="true" />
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
