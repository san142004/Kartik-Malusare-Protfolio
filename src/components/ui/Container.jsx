function Container({ children, size = 'wide', className = '', as: Component = 'div', ...props }) {
  const sizes = {
    narrow: 'max-w-[960px]',
    wide: 'max-w-[1280px]',
    full: 'max-w-none',
  }

  return (
    <Component
      className={`mx-auto w-full px-5 sm:px-8 lg:px-10 ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  )
}

export default Container
