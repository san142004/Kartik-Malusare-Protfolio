import { Link } from 'react-router-dom'
import Container from '../components/ui/Container.jsx'
import SEO from '../components/seo/SEO.jsx'

function NotFound() {
  return (
    <>
      <SEO title="Page Not Found | Marketing Portfolio" description="The requested portfolio page could not be found." />
      <main id="main-content" tabIndex={-1} className="flex min-h-screen items-center bg-primary text-white">
      <Container className="text-center">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-secondary">404</p>
        <h1 className="mt-3 font-heading text-4xl font-bold">Page not found</h1>
        <p className="mx-auto mt-4 max-w-lg text-muted">
          The page you requested does not exist in this portfolio.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex min-h-11 items-center rounded-sm bg-secondary px-5 py-3 font-semibold text-primary focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-white"
        >
          Return to portfolio
        </Link>
      </Container>
      </main>
    </>
  )
}

export default NotFound
