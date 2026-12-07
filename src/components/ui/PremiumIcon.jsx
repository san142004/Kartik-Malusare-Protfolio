import { Target } from 'lucide-react'

function PremiumIcon({
  icon: Icon = Target,
  size = 'md',
  tone = 'teal',
  label,
  iconSize = 22,
  className = '',
}) {
  const sizeClass = {
    sm: 'size-10 rounded-xl',
    md: '',
    lg: 'size-14 rounded-2xl',
  }[size] || ''
  const toneClass = {
    teal: '',
    dark: 'premium-icon--dark',
    quiet: 'premium-icon--quiet',
  }[tone] || ''

  return (
    <span
      className={`premium-icon ${sizeClass} ${toneClass} ${className}`}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : 'true'}
    >
      <Icon className="premium-icon__glyph" size={iconSize} strokeWidth={1.8} aria-hidden="true" />
    </span>
  )
}

export default PremiumIcon
