function getMonogram(initials, name) {
  const supplied = typeof initials === 'string' ? initials.trim() : ''
  if (supplied) return supplied.slice(0, 3).toUpperCase()

  const nameParts = typeof name === 'string' ? name.trim().split(/\s+/).filter(Boolean) : []
  return nameParts.slice(0, 2).map((part) => part[0]).join('').toUpperCase()
}

function Monogram({ initials, name, size = 'sm', className = '', decorative = true }) {
  const mark = getMonogram(initials, name)
  const sizeClass = size === 'lg' ? 'premium-monogram--large' : ''

  return (
    <span className={`premium-monogram ${sizeClass} ${className}`} aria-hidden={decorative || undefined}>
      {mark}
    </span>
  )
}

export default Monogram
