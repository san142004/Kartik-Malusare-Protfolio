import { forwardRef } from 'react'

const sizes = {
  sm: 'button--sm',
  md: 'button--md',
  lg: 'button--lg',
}

const variants = {
  primary: 'button--primary',
  secondary: 'button--secondary',
  outline: 'button--outline',
  ghost: 'button--ghost',
  text: 'button--text',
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
      className={`button focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-accent-dark focus-visible:ring-offset-2 ${sizes[size]} ${variants[variant]} ${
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
      {!loading && leadingIcon && <span className="button__icon button__icon--leading">{leadingIcon}</span>}
      <span className="button__label">{loading ? 'Loading...' : children}</span>
      {!loading && trailingIcon && <span className="button__icon button__icon--trailing">{trailingIcon}</span>}
    </Component>
  )
})

export default Button
