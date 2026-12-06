import { forwardRef } from 'react'

const sizes = {
  sm: 'min-h-10 px-4 text-sm',
  md: 'min-h-11 px-5 text-sm',
  lg: 'min-h-12 px-6 text-base',
}

const variants = {
  primary: 'border-secondary bg-secondary text-primary hover:bg-[#34C9BA]',
  secondary: 'border-surface-dark bg-surface-dark text-white hover:bg-primary',
  outline: 'border-accent-dark bg-transparent text-accent-dark hover:bg-accent-dark hover:text-white',
  ghost: 'border-transparent bg-transparent text-primary hover:bg-primary/5',
  text: 'border-transparent bg-transparent px-1 text-accent-dark hover:text-primary',
}

const Button = forwardRef(function Button(
  {
    children,
    variant = 'primary',
    size = 'md',
    leadingIcon,
    trailingIcon,
    disabled = false,
    loading = false,
    fullWidth = false,
    as,
    href,
    className = '',
    type = 'button',
    ...props
  },
  ref,
) {
  const Component = as || (href ? 'a' : 'button')
  const isDisabled = disabled || loading
  const interactionProps =
    Component === 'button'
      ? { type, disabled: isDisabled, 'aria-busy': loading || undefined }
      : isDisabled
        ? { 'aria-disabled': 'true', tabIndex: -1 }
        : { href }

  return (
    <Component
      ref={ref}
      className={`inline-flex items-center justify-center gap-2 rounded-sm border font-semibold transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-accent-dark focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-55 ${sizes[size]} ${variants[variant]} ${
        fullWidth ? 'w-full' : ''
      } ${className}`}
      {...interactionProps}
      {...props}
    >
      {loading && (
        <span
          className="size-4 animate-spin rounded-full border-2 border-current border-r-transparent"
          aria-hidden="true"
        />
      )}
      {!loading && leadingIcon}
      <span>{loading ? 'Loading...' : children}</span>
      {!loading && trailingIcon}
    </Component>
  )
})

export default Button
