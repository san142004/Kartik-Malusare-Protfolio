import { useEffect } from 'react'
import { siteConfig } from '../../config/siteConfig.js'

function StructuredData() {
  useEffect(() => {
    if (!siteConfig.personEnabled || !siteConfig.personName || !siteConfig.siteUrl) return undefined
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.dataset.structuredData = 'person'
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: siteConfig.personName,
      url: siteConfig.siteUrl,
    })
    document.head.appendChild(script)
    return () => script.remove()
  }, [])

  return null
}

export default StructuredData
