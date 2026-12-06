import { Link, useLocation } from 'react-router-dom'
import Container from '../ui/Container.jsx'
import SocialLinks from '../ui/SocialLinks.jsx'
import BackToTop from '../ui/BackToTop.jsx'
import { profile } from '../../data/profile.js'
import { navigation } from '../../data/navigation.js'

function Footer() {
  const location = useLocation()
  const year = new Date().getFullYear()
  const availableItems = navigation.filter((item) => item.available)

  return (
    <footer className="bg-primary py-12 text-ivory">
      <Container>
        <div className="grid gap-10 md:grid-cols-[1fr_auto] md:items-start">
          <div className="max-w-md">
            <Link to="/#home" className="font-heading text-2xl font-bold text-white focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-secondary">
              {profile.initials}<span className="text-secondary">.</span>
            </Link>
            <p className="mt-4 text-sm font-semibold text-ivory">{profile.name}</p>
            <p className="mt-2 text-sm text-muted">{profile.designation}</p>
            {Object.keys(profile.socialLinks || {}).length > 0 && (
              <SocialLinks links={profile.socialLinks} className="mt-5 text-white" />
            )}
          </div>

          <nav aria-label="Footer navigation">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-secondary">Quick navigation</p>
            <ul className="grid grid-cols-2 gap-x-8 gap-y-3">
              {availableItems.map((item) => (
                <li key={item.id}>
                  <Link
                    to={location.pathname === '/' ? item.href : `/${item.href}`}
                    className="inline-flex min-h-11 items-center text-sm text-ivory hover:text-secondary focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-secondary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex items-center justify-between border-t border-white/10 pt-6">
          <p className="text-xs text-muted">© {year} {profile.name}. All rights reserved.</p>
          <BackToTop />
        </div>
      </Container>
    </footer>
  )
}

export default Footer
