import { ArrowUpRight } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import Container from '../ui/Container.jsx'
import SocialLinks from '../ui/SocialLinks.jsx'
import BackToTop from '../ui/BackToTop.jsx'
import Monogram from '../ui/Monogram.jsx'
import { profile } from '../../data/profile.js'
import { navigation } from '../../data/navigation.js'
import useSectionTimeline, { sectionMotion } from '../../hooks/useSectionTimeline.js'

function animateFooter(timeline, select) {
  timeline
    .from(select('.signature-footer__identity'), sectionMotion.heading, 0)
    .from(select('.signature-footer__rule'), { scaleX: 0, duration: 0.54 }, 0.06)
    .from(select('.signature-footer__wordmark'), { opacity: 0, y: 10, duration: 0.55 }, 0.12)
}

export default function Footer({ content = profile }) {
  const location = useLocation()
  const ref = useSectionTimeline(animateFooter)
  const year = new Date().getFullYear()
  const availableItems = navigation.filter((item) => item.available)

  return (
    <footer ref={ref} className="signature-footer">
      <Container>
        <div className="signature-footer__rule" aria-hidden="true" />
        <div className="signature-footer__layout">
          <div className="signature-footer__identity">
            <Link to="/#home" className="signature-footer__brand">
              <Monogram initials={content.initials} name={content.name} decorative={false} />
              <span>{content.name}</span>
            </Link>
            {content.designation && <p>{content.designation}</p>}
            <SocialLinks links={content.socialLinks} />
          </div>
          <nav aria-label="Footer navigation">
            <p className="closing-label">Explore the portfolio</p>
            <ul className="signature-footer__nav">
              {availableItems.map((item) => (
                <li key={item.id}>
                  <Link to={location.pathname === '/' ? item.href : `/${item.href}`}>
                    <span>{item.label}</span><ArrowUpRight size={14} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="signature-footer__wordmark" aria-hidden="true">{content.name}</div>

        <div className="signature-footer__base">
          <p>© {year} {content.name}. All rights reserved.</p>
          <BackToTop />
        </div>
      </Container>
    </footer>
  )
}
