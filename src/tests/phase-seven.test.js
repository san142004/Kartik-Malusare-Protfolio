import { setCanonical, setMeta } from '../utils/seo.js'
import { isSafeUrl } from '../utils/urls.js'

describe('Phase 7 SEO and security utilities', () => {
  beforeEach(() => {
    document.head.innerHTML = ''
  })

  it('renders demo noindex metadata', () => {
    setMeta('robots', 'noindex, nofollow, noarchive')
    expect(document.head.querySelector('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow, noarchive')
  })

  it('sets and removes canonical URLs safely', () => {
    setCanonical('https://example.com/projects/demo')
    expect(document.head.querySelector('link[rel="canonical"]')).toHaveAttribute('href', 'https://example.com/projects/demo')
    setCanonical('')
    expect(document.head.querySelector('link[rel="canonical"]')).not.toBeInTheDocument()
  })

  it('allows only safe external, mail, and telephone protocols', () => {
    expect(isSafeUrl('https://example.com')).toBe(true)
    expect(isSafeUrl('mailto:demo@example.com')).toBe(true)
    expect(isSafeUrl('tel:+123456789')).toBe(true)
    expect(isSafeUrl('javascript:alert(1)')).toBe(false)
    expect(isSafeUrl('data:text/html,unsafe')).toBe(false)
  })
})
