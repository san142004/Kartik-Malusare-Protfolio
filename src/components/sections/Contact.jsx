import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { Mail, MapPin, Phone, Download } from 'lucide-react'
import Container from '../ui/Container.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import SocialLinks from '../ui/SocialLinks.jsx'
import Button from '../ui/Button.jsx'
import { profile } from '../../data/profile.js'
import { isSafeUrl } from '../../utils/urls.js'


function Contact() {
  const rootRef = useRef(null)

  useLayoutEffect(() => {
    const element = rootRef.current
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const context = gsap.context(() => {
      gsap.from('[data-contact-reveal]', {
        opacity: 0,
        y: 12,
        duration: 0.5,
        stagger: 0.06,
        ease: 'power2.out',
        scrollTrigger: { trigger: element, start: 'top 78%', once: true },
      })
    }, element)
    return () => context.revert()
  }, [])

  const resumeAvailable = typeof profile.resumePath === 'string' && profile.resumePath.startsWith('/resume/')
  const validEmail = typeof profile.email === 'string' && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(profile.email)
  const validPhone = typeof profile.phone === 'string' && /^tel:[+\d()[\]\s-]+$/i.test(profile.phone)
  const socialLinks = Object.fromEntries(
    Object.entries(profile.socialLinks || {}).filter(([, url]) => isSafeUrl(url)),
  )
  const hasContact = validEmail || validPhone || profile.location || Object.keys(socialLinks).length > 0

  return (
    <section
      ref={rootRef}
      id="contact"
      className="scroll-mt-20 bg-ivory py-16 text-primary sm:py-20 lg:py-24"
      aria-labelledby="contact-heading"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1fr_0.75fr] lg:items-start">
          <div data-contact-reveal>
            <SectionHeading
              id="contact-heading"
              eyebrow="08 / CONTACT"
              title="Let's Connect"
              description="Open to professional conversations, knowledge sharing, and meaningful connections."
            />
          </div>

          <div data-contact-reveal className="rounded-md border border-border-light bg-surface-light p-5 sm:p-6">
            {hasContact ? (
              <address className="not-italic">
                {validEmail && (
                  <a href={`mailto:${profile.email}`} className="flex min-h-12 items-center gap-3 border-b border-border-light text-sm font-bold text-accent-dark focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-accent-dark">
                    <Mail size={18} aria-hidden="true" /> {profile.email}
                  </a>
                )}
                {validPhone && (
                  <a href={profile.phone} className="flex min-h-12 items-center gap-3 border-b border-border-light text-sm font-bold text-accent-dark focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-accent-dark">
                    <Phone size={18} aria-hidden="true" /> {profile.phone.replace('tel:', '')}
                  </a>
                )}
                {profile.location && (
                  <p className="flex min-h-12 items-center gap-3 text-sm text-body-dark">
                    <MapPin size={18} className="text-accent-dark" aria-hidden="true" /> {profile.location}
                  </p>
                )}
              </address>
            ) : (
              <p className="text-sm leading-6 text-body-dark">Development demo: approved professional contact information has not been provided yet.</p>
            )}

            {Object.keys(socialLinks).length > 0 && <SocialLinks links={socialLinks} className="mt-5" />}
            {resumeAvailable && (
              <Button
                href={profile.resumePath}
                download
                variant="outline"
                leadingIcon={<Download size={18} aria-hidden="true" />}
                className="mt-6"
              >
                Download CV
              </Button>
            )}
          </div>
        </div>
      </Container>
    </section>
  )
}

export default Contact
