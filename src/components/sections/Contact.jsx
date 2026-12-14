import { ArrowUpRight, Download, Linkedin, Mail, MapPin, Phone } from 'lucide-react'
import Container from '../ui/Container.jsx'
import SocialLinks from '../ui/SocialLinks.jsx'
import PremiumIcon from '../ui/PremiumIcon.jsx'
import Button from '../ui/Button.jsx'
import { ContactOrbit } from '../graphics/ClosingGraphics.jsx'
import { profile } from '../../data/profile.js'
import { publicAssetUrl, emailHref, getSocialLinks, isSafeHttpUrl, isLocalPdfPath, phoneHref } from '../../utils/urls.js'
import useSectionTimeline, { sectionMotion } from '../../hooks/useSectionTimeline.js'
import useReducedMotion from '../../hooks/useReducedMotion.js'
import useSectionSpotlight from '../../hooks/useSectionSpotlight.js'

function animateContact(timeline, select) {
  timeline
    .from(select('.contact-title'), sectionMotion.heading, 0)
    .from(select('.contact-orbit'), { opacity: 0, scale: 0.98, duration: 0.55 }, 0.08)
    .from(select('.contact-panel'), { ...sectionMotion.item, y: 5 }, 0.12)
}

function ContactRow({ icon, label, value, href, ...linkProps }) {
  const content = (
    <>
      <PremiumIcon icon={icon} size="sm" tone="dark" iconSize={17} />
      <span><span className="closing-label">{label}</span><span>{value}</span></span>
      {href && <ArrowUpRight size={19} aria-hidden="true" />}
    </>
  )
  return href ? <a href={href} className="contact-row" {...linkProps}>{content}</a> : <p className="contact-row">{content}</p>
}

export default function Contact({ content = profile }) {
  const ref = useSectionTimeline(animateContact)
  const reduced = useReducedMotion()
  useSectionSpotlight(ref, reduced, 'contact')

  const email = emailHref(content.email)
  const phone = phoneHref(content.phone)
  const { linkedin, ...otherLinks } = content.socialLinks ?? {}
  const hasLinkedIn = isSafeHttpUrl(linkedin)
  const hasAddress = email || phone || content.location || hasLinkedIn
  const links = isSafeHttpUrl(content.portfolioUrl)
    ? { ...otherLinks, portfolio: content.portfolioUrl }
    : otherLinks
  const hasSocials = getSocialLinks(links).length > 0
  const resume = isLocalPdfPath(content.resumePath)

  return (
    <section ref={ref} id="contact" className="closing-contact" aria-labelledby="contact-heading">
      <div aria-hidden="true" className="contact-field">
        <ContactOrbit />
        <div className="dust" />
        <div className="dust dust-far" />
        <div className="contact-field__spotlight" />
      </div>
      <Container className="contact-layout">
        <div className="contact-intro">
          <p className="closing-label contact-kicker"><span>07</span> Professional connections</p>
          <h2 id="contact-heading" className="contact-title">Let's <span>Connect</span></h2>
          <p className="contact-intro__description">{content.contactIntro}</p>
          {content.opportunities && <p className="contact-intro__description">{content.opportunities}</p>}
        </div>
        <div className="contact-panel">
          {hasAddress && (
            <address>
              {email && <ContactRow icon={Mail} label="Email" value={content.email} href={email} />}
              {phone && <ContactRow icon={Phone} label="Phone" value={content.phone.replace(/^tel:/i, '')} href={phone} />}
              {content.location && <ContactRow icon={MapPin} label="Location" value={content.location} />}
              {hasLinkedIn && <ContactRow icon={Linkedin} label="LinkedIn" value={content.name || 'View profile'}
                href={linkedin} target="_blank" rel="noopener noreferrer" aria-label="Visit LinkedIn profile" />}
            </address>
          )}
          {!hasAddress && !hasSocials && (
            <p className="contact-panel__notice">Development demo: approved professional contact information has not been provided yet.</p>
          )}
          <SocialLinks links={links} className="contact-panel__socials" />
          {resume && (
            <Button href={publicAssetUrl(content.resumePath)} download variant="outline" className="button--on-dark contact-panel__resume"
              leadingIcon={<Download size={18} aria-hidden="true" />}>
              Download CV
            </Button>
          )}
        </div>
      </Container>
    </section>
  )
}
