function SectionHeading({
  eyebrow,
  title,
  highlight,
  accentWords = [],
  description,
  align = 'left',
  theme = 'light',
  level = 2,
  number,
  layout = 'stacked',
  className = '',
  id,
}) {
  const Heading = `h${Math.min(6, Math.max(1, Number(level) || 2))}`
  const alignClass = align === 'center' ? 'section-heading--center' : ''
  const layoutClass = layout === 'split' && align !== 'center' ? 'section-heading--split' : ''
  const themeClass = theme === 'dark' ? 'section-heading--dark' : 'section-heading--light'
  const accentSet = new Set(accentWords)
  const titleParts = typeof title === 'string' && accentSet.size
    ? title.split(/(\s+)/).map((part, index) => (
      accentSet.has(part) ? <span key={`${part}-${index}`} className="section-heading__accent">{part}</span> : part
    ))
    : title
  const headingContent = highlight
    ? <>{titleParts}<span className="section-heading__accent"> {highlight}</span></>
    : titleParts

  return (
    <header className={`section-heading ${themeClass} ${alignClass} ${layoutClass} ${className}`}>
      {(eyebrow || number) && (
        <p className="section-heading__meta">
          {number && <span className="section-heading__number">{number}</span>}
          {eyebrow && <span>{eyebrow}</span>}
          <span className="section-heading__rule" aria-hidden="true" />
        </p>
      )}
      <div>
        <Heading id={id} className="section-heading__title">{headingContent}</Heading>
        {description && <p className="section-heading__description">{description}</p>}
      </div>
    </header>
  )
}

export default SectionHeading
