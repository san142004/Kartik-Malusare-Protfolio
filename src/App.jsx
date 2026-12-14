import { lazy, Suspense, useLayoutEffect, useRef } from 'react'
import { Route, Routes, useLocation, useNavigationType } from 'react-router-dom'
import { gsap } from './utils/gsap.js'
import { motion } from './utils/animationConfig.js'
import useReducedMotion from './hooks/useReducedMotion.js'
import Home from './pages/Home.jsx'
import NotFound from './pages/NotFound.jsx'
import SEO from './components/seo/SEO.jsx'
import StructuredData from './components/seo/StructuredData.jsx'

const isDevelopment = import.meta.env.DEV
const DesignSystem = isDevelopment
  ? lazy(() => import('./pages/DesignSystem.jsx'))
  : null
const CampaignCaseStudy = lazy(() => import('./pages/CampaignCaseStudy.jsx'))
const ProjectDetails = lazy(() => import('./pages/ProjectDetails.jsx'))

function App() {
  const location = useLocation()
  const navigation = useNavigationType()
  const previous = useRef(null)
  const routeContent = useRef(null)
  const previousPathname = useRef(location.pathname)
  const reducedMotion = useReducedMotion()

  useLayoutEffect(() => {
    const prior = previous.current
    previous.current = location
    if (location.hash) {
      let id
      try {
        id = decodeURIComponent(location.hash.slice(1))
      } catch {
        return undefined
      }
      const frame = requestAnimationFrame(() => {
        const target = document.getElementById(id)
        if (!target) return
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        target.scrollIntoView({ block: 'start', behavior: navigation === 'POP' || reduced ? 'instant' : 'smooth' })
        if (navigation !== 'POP') {
          if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
          target.focus({ preventScroll: true })
        }
      })
      return () => cancelAnimationFrame(frame)
    }
    if (navigation !== 'POP' && prior?.pathname !== location.pathname && !location.pathname.startsWith('/projects/')) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      document.getElementById('main-content')?.focus({ preventScroll: true })
    }
    return undefined
  }, [location, navigation])

  useLayoutEffect(() => {
    const changedPath = previousPathname.current !== location.pathname
    previousPathname.current = location.pathname
    if (!changedPath || reducedMotion || !routeContent.current) return undefined

    const context = gsap.context(() => {
      gsap.fromTo(routeContent.current, { opacity: 0.94, y: 4 }, {
        opacity: 1,
        y: 0,
        duration: motion.duration.route,
        ease: motion.ease,
        clearProps: 'opacity,transform',
      })
    }, routeContent)

    return () => context.revert()
  }, [location.pathname, reducedMotion])

  return (
    <>
      <SEO />
      <StructuredData />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div ref={routeContent} className="route-transition-shell">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/campaigns/:slug" element={
            <Suspense fallback={<main className="min-h-screen">Loading campaign...</main>}>
              <CampaignCaseStudy />
            </Suspense>
          } />
          <Route
            path="/projects/:slug"
            element={
              <Suspense fallback={<main className="min-h-screen bg-primary p-8 text-ivory">Loading case study...</main>}>
                <ProjectDetails />
              </Suspense>
            }
          />
          {isDevelopment && DesignSystem && (
            <Route
              path="/dev/design-system"
              element={
                <Suspense fallback={<div className="p-8">Loading development preview...</div>}>
                  <DesignSystem />
                </Suspense>
              }
            />
          )}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </>
  )
}

export default App
