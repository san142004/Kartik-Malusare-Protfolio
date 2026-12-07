import { Globe, Instagram, Linkedin, Mail } from 'lucide-react'
import { getSocialLinks } from '../../utils/urls.js'

const platformDetails = new Map([
  ['linkedin', { icon: Linkedin, label: 'LinkedIn' }],
  ['instagram', { icon: Instagram, label: 'Instagram' }],
  ['email', { icon: Mail, label: 'Email' }],
])

function SocialLinks({ links, size = 20, className = '' }) {
  const items = getSocialLinks(links)
  if (!items.length) return null

  return (
    <div className={`professional-links ${className}`} role="group" aria-label="Professional profiles">
      {items.map(({ platform, href }) => {
        const details = platformDetails.get(platform)
        const Icon = details?.icon ?? Globe
        const label = details?.label ?? platform.replace(/[-_]/g, ' ')
        const isEmail = platform === 'email'
        return (
          <a key={platform} href={href} aria-label={isEmail ? 'Send email' : `Visit ${label} profile`}
            {...(!isEmail && { target: '_blank', rel: 'noopener noreferrer' })}>
            <Icon size={size} aria-hidden="true" />
          </a>
        )
      })}
    </div>
  )
}

export default SocialLinks
