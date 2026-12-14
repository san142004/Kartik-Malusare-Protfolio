import { publicAssetUrl, isLocalPdfPath } from '../../utils/urls.js'
import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowDownToLine, ArrowRight, Menu, X } from 'lucide-react'
import { createPortal } from 'react-dom'
import { gsap } from '../../utils/gsap.js'
import useReducedMotion from '../../hooks/useReducedMotion.js'
import { motion } from '../../utils/animationConfig.js'
import Monogram from '../ui/Monogram.jsx'
import SocialLinks from '../ui/SocialLinks.jsx'
import { profile } from '../../data/profile.js'

function MobileMenu({ items, activeSection, open, onOpenChange }) {
  const triggerRef = useRef(null)
  const closeRef = useRef(null)
  const panelRef = useRef(null)
  const [present, setPresent] = useState(open)
  const location = useLocation()
  const reducedMotion = useReducedMotion()
  const opened = useRef(false)

  useEffect(() => {
    if (open) {
      opened.current = true
      setPresent(true)
      return undefined
    }
    if (!present) return undefined

    const timeout = window.setTimeout(() => setPresent(false), reducedMotion ? 0 : motion.duration.normal * 1000)
    return () => window.clearTimeout(timeout)
  }, [open, present, reducedMotion])

  useEffect(() => {
    if (!open) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onOpenChange(false)
        triggerRef.current?.focus()
      }

      if (event.key === 'Tab' && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll('a[href], button:not([disabled])')
        if (!focusable.length) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [open, onOpenChange])

  useEffect(() => {
    if (!open || !present) return undefined

    if (!panelRef.current?.contains(document.activeElement)) closeRef.current?.focus({ preventScroll: true })
    if (reducedMotion || !panelRef.current) {
      return undefined
    }

    const context = gsap.context(() => {
      gsap.fromTo(
        panelRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: motion.duration.menu, ease: motion.ease },
      )
      gsap.fromTo(
        panelRef.current.querySelectorAll('[data-menu-item]'),
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: motion.duration.normal, stagger: 0.035, ease: motion.ease },
      )
    }, panelRef)

    return () => context.revert()
  }, [open, present, reducedMotion])

  useEffect(() => {
    if (open || present || !opened.current) return
    opened.current = false
    if (document.activeElement === document.body) triggerRef.current?.focus({ preventScroll: true })
  }, [open, present])

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 768px)')
    const closeOnDesktop = (event) => {
      if (event.matches) onOpenChange(false)
    }
    desktop.addEventListener('change', closeOnDesktop)
    return () => desktop.removeEventListener('change', closeOnDesktop)
  }, [onOpenChange])

  const closeMenu = () => onOpenChange(false)

  return (
    <>
      <div className="md:hidden">
        <button
          ref={triggerRef}
          type="button"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => onOpenChange(!open)}
          className="inline-flex size-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-ivory transition-colors hover:border-luminous/35 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-luminous"
        >
          <Menu aria-hidden="true" />
        </button>
      </div>

      {present && createPortal(
        <div
          className={`mobile-menu mobile-menu-backdrop fixed inset-0 z-50 ${open ? '' : 'mobile-menu--closing'}`}
          role="dialog"
          aria-modal={open ? 'true' : undefined}
          aria-hidden={open ? undefined : 'true'}
          aria-label="Mobile navigation"
          inert={!open}
          style={{ pointerEvents: open ? 'auto' : 'none' }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeMenu()
          }}
        >
          <div
            ref={panelRef}
            id="mobile-navigation"
            className="mx-auto flex h-full min-h-[100svh] w-full max-w-2xl flex-col overflow-y-auto px-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-[calc(1.25rem+env(safe-area-inset-top))] sm:px-10"
          >
            <div className="flex min-h-12 items-center justify-between">
              <div className="flex items-center gap-3">
                <Monogram initials={profile.initials} name={profile.name} />
                <span className="font-heading text-xs font-semibold text-ivory">{profile.name}</span>
              </div>
              <button
                ref={closeRef}
                type="button"
                aria-label="Dismiss mobile navigation"
                onClick={closeMenu}
                className="inline-flex size-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-ivory transition-colors hover:border-luminous/55 hover:text-luminous focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-luminous"
              >
                <X aria-hidden="true" />
              </button>
            </div>

            <nav className="mt-8" aria-label="Mobile primary navigation">
              <ul className="m-0 list-none p-0">
                {items.map((item, index) => (
                  <li key={item.id} data-menu-item>
                    <Link
                      to={location.pathname === '/' ? item.href : `/${item.href}`}
                      aria-current={
                        (activeSection === 'tools' && item.id === 'expertise') || activeSection === item.id
                          ? (/^\/(projects|campaigns)\//.test(location.pathname) ? 'page' : 'location')
                          : undefined
                      }
                      onClick={closeMenu}
                      className="mobile-menu-link rounded-sm focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-luminous"
                    >
                      <span className="mobile-menu-link__number" aria-hidden="true">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span>{item.label}</span>
                      <ArrowRight className="mobile-menu-link__arrow" size={18} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mt-auto flex flex-wrap items-end justify-between gap-5 pt-10">
              <div>
                <p className="type-mono-label mb-3 text-luminous">Digital Marketing Portfolio</p>
                <div className="decorative-rule w-36 text-luminous" />
              </div>
              {isLocalPdfPath(profile.resumePath) && (
                <a href={publicAssetUrl(profile.resumePath)} download className="closing-text-link">
                  <ArrowDownToLine size={16} aria-hidden="true" /> Download CV
                </a>
              )}
              {Object.keys(profile.socialLinks || {}).length > 0 && (
                <SocialLinks links={profile.socialLinks} className="text-ivory" />
              )}
            </div>
          </div>
        </div>,
        document.body,
      )}
    </>
  )
}

export default MobileMenu
