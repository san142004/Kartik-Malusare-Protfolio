function Badge({ children, variant = 'neutral', className = '' }) {
  const variants = {
    neutral: 'border-border-light bg-white text-primary',
    teal: 'border-transparent bg-secondary text-primary',
    outline: 'border-accent-dark/40 bg-transparent text-accent-dark',
  }

  return (
    <span
      className={`inline-flex min-h-7 items-center rounded-full border px-3 py-1 text-xs font-bold ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  )
}

export default Badge
