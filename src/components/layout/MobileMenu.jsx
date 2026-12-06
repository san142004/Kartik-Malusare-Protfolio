import { useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import gsap from 'gsap'
import { motion } from '../../utils/animationConfig.js'

function MobileMenu({ items, activeSection, open, onOpenChange }) {
  const triggerRef = useRef(null)
  const panelRef = useRef(null)
  const location = useLocation()

  useEffect(() => {
    if (!open) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    panelRef.current?.querySelector('a')?.focus()

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.fromTo(
        panelRef.current,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: motion.duration.menu, ease: motion.ease },
      )
      gsap.fromTo(
        panelRef.current?.querySelectorAll('li') || [],
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: motion.duration.normal, stagger: 0.04, ease: motion.ease },
      )
    }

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
    const desktop = window.matchMedia('(min-width: 768px)')
    const closeOnDesktop = (event) => {
      if (event.matches) onOpenChange(false)
    }
    desktop.addEventListener('change', closeOnDesktop)
    return () => desktop.removeEventListener('change', closeOnDesktop)
  }, [onOpenChange])

  const closeMenu = () => onOpenChange(false)

  return (
    <div className="md:hidden">
      <button
        ref={triggerRef}
        type="button"
        aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={open}
        aria-controls="mobile-navigation"
        onClick={() => onOpenChange(!open)}
        className="inline-flex size-11 items-center justify-center rounded-sm text-white focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-secondary"
      >
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>

      {open && (
        <div
          className="fixed inset-x-0 bottom-0 top-18 z-20 bg-primary/95 pt-5"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeMenu()
          }}
        >
          <div ref={panelRef} id="mobile-navigation" className="px-5">
            <nav aria-label="Mobile primary navigation">
              <ul className="border-t border-white/10">
                {items.map((item) => (
                  <li key={item.id} className="border-b border-white/10">
                    <Link
                      to={location.pathname === '/' ? item.href : `/${item.href}`}
                      aria-current={(activeSection === 'tools' && item.id === 'expertise') || activeSection === item.id ? 'page' : undefined}
                      onClick={closeMenu}
                      className="flex min-h-14 items-center font-heading text-lg font-semibold text-white hover:text-secondary focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-secondary"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      )}
    </div>
  )
}

export default MobileMenu
