function Card({ children, variant = 'light', hover = false, className = '', as: Component = 'article', ...props }) {
  const variants = {
    dark: 'border-white/10 bg-surface-dark text-white',
    light: 'border-border-light/70 bg-white text-primary',
    outline: 'border-border-light bg-transparent text-primary',
  }

  return (
    <Component
      className={`rounded-md border p-5 sm:p-6 ${variants[variant]} ${
        hover ? 'transition-transform duration-200 hover:-translate-y-1' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </Component>
  )
}

export default Card
