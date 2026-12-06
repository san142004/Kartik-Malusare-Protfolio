import { Linkedin, Instagram, Mail } from 'lucide-react'
import { isSafeUrl } from '../../utils/urls.js'

const platformIcons = {
  linkedin: Linkedin,
  instagram: Instagram,
  email: Mail,
}

function SocialLinks({ links = {}, size = 20, className = '' }) {
  const items = Object.entries(links).filter(([, value]) => isSafeUrl(value))

  return (
    <div className={`flex flex-wrap gap-3 ${className}`} aria-label="Professional profiles">
      {items.map(([platform, url]) => {
        const Icon = platformIcons[platform]
        if (!Icon) return null
        const external = !url.startsWith('mailto:')

        return (
          <a
            key={platform}
            href={url}
            aria-label={platform === 'email' ? 'Send email' : `Visit ${platform} profile`}
            className="inline-flex size-11 items-center justify-center rounded-full border border-border-light text-current transition-colors hover:border-secondary hover:text-secondary focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-secondary"
            {...(external
              ? { target: '_blank', rel: 'noopener noreferrer' }
              : {})}
          >
            <Icon size={size} aria-hidden="true" />
          </a>
        )
      })}
    </div>
  )
}

export default SocialLinks
