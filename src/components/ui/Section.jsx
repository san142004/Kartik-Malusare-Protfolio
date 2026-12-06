function Section({ children, variant = 'light', id, className = '', as: Component = 'section', ...props }) {
  const variants = {
    dark: 'bg-primary text-white',
    light: 'bg-ivory text-primary',
    soft: 'bg-surface-light text-primary',
  }

  return (
    <Component
      id={id}
      className={`scroll-mt-20 py-16 sm:py-20 lg:py-24 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  )
}

export default Section
