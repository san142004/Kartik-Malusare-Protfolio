function Badge({ children, variant = 'neutral', className = '' }) {
  const variants = {
    neutral: 'premium-badge--neutral',
    teal: 'premium-badge--teal',
    accent: 'premium-badge--accent',
    outline: 'premium-badge--outline',
    technical: 'premium-badge--technical',
    category: 'premium-badge--category',
  }

  return (
    <span
      className={`premium-badge ${variants[variant] || variants.neutral} ${className}`}
    >
      {children}
    </span>
  )
}

export default Badge
