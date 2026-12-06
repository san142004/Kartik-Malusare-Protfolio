import { lazy, Suspense, useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home.jsx'
import NotFound from './pages/NotFound.jsx'
import SEO from './components/seo/SEO.jsx'
import StructuredData from './components/seo/StructuredData.jsx'

const isDevelopment = import.meta.env.DEV
const DesignSystem = isDevelopment
  ? lazy(() => import('./pages/DesignSystem.jsx'))
  : null
const ProjectDetails = lazy(() => import('./pages/ProjectDetails.jsx'))

function App() {
  const location = useLocation()

  useEffect(() => {
    if (location.pathname !== '/' || location.hash) {
      requestAnimationFrame(() => document.getElementById('main-content')?.setAttribute('tabindex', '-1'))
    }
    if (location.pathname === '/') document.title = 'Marketing Portfolio'
    if (location.hash) {
      requestAnimationFrame(() => {
        document.querySelector(location.hash)?.scrollIntoView({ block: 'start' })
      })
    } else if (!location.pathname.startsWith('/projects/')) {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }, [location.pathname, location.hash])

  return (
    <>
      <SEO
        title={location.pathname.startsWith('/projects/') ? 'Demo Case Study | Marketing Portfolio' : 'Marketing Portfolio'}
        description="Demo personal portfolio for a Digital Marketing and Performance Marketing professional."
      />
      <StructuredData />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/projects/:slug"
          element={
            <Suspense fallback={<main className="min-h-screen bg-primary p-8 text-white">Loading case study...</main>}>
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
    </>
  )
}

export default App
