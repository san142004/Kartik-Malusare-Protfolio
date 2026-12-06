import { useEffect } from 'react'
import { removeMeta, setCanonical, setMeta } from '../../utils/seo.js'
import { siteConfig } from '../../config/siteConfig.js'

function SEO({ title, description, type = 'website', noindex = true, canonical = '' }) {
  useEffect(() => {
    document.title = title || siteConfig.name
    setMeta('description', description || siteConfig.description)
    setMeta('robots', noindex ? 'noindex, nofollow, noarchive' : 'index, follow')
    setMeta('og:title', title || siteConfig.name, 'property')
    setMeta('og:description', description || siteConfig.description, 'property')
    setMeta('og:type', type, 'property')
    setMeta('og:locale', siteConfig.locale, 'property')
    setMeta('twitter:card', siteConfig.socialImage ? 'summary_large_image' : 'summary')
    setCanonical(canonical)

    return () => {
      document.title = siteConfig.name
      setMeta('description', siteConfig.description)
      setMeta('robots', 'noindex, nofollow, noarchive')
      setMeta('og:title', siteConfig.name, 'property')
      setMeta('og:description', siteConfig.description, 'property')
      removeMeta('og:type', 'property')
      removeMeta('og:locale', 'property')
      removeMeta('twitter:card')
      setCanonical('')
    }
  }, [title, description, type, noindex, canonical])

  return null
}

export default SEO
