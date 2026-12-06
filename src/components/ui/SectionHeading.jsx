function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = 'left',
  theme = 'light',
  level = 2,
  className = '',
  id,
}) {
  const Heading = `h${level}`
  const alignment = align === 'center' ? 'mx-auto text-center' : 'text-left'
  const titleColor = theme === 'dark' ? 'text-white' : 'text-primary'

  return (
    <header className={`max-w-3xl ${alignment} ${className}`}>
      {eyebrow && (
        <p className={`mb-3 text-xs font-bold uppercase tracking-[0.18em] ${theme === 'dark' ? 'text-secondary' : 'text-accent-dark'}`}>
          {eyebrow}
        </p>
      )}
      <Heading id={id} className={`font-heading text-3xl font-bold leading-tight sm:text-4xl ${titleColor}`}>
        {title}
        {highlight && <span className={theme === 'dark' ? 'text-secondary' : 'text-accent-dark'}> {highlight}</span>}
      </Heading>
      {description && (
        <p className={`mt-4 text-base leading-7 ${theme === 'dark' ? 'text-muted' : 'text-body-dark'}`}>
          {description}
        </p>
      )}
    </header>
  )
}

export default SectionHeading
