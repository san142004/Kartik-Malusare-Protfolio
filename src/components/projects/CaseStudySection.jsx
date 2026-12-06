function CaseStudySection({ number, heading, children, paragraphs, items }) {
  return (
    <section data-case-reveal className="border-t border-border-light pt-8">
      {heading && (
        <h2 className="font-heading text-2xl font-bold text-primary sm:text-3xl">
          {number && <span className="mr-3 text-accent-dark">{number}</span>}
          {heading}
        </h2>
      )}
      {paragraphs?.map((paragraph) => (
        <p key={paragraph} className="mt-5 max-w-3xl text-base leading-7 text-body-dark">{paragraph}</p>
      ))}
      {items?.length > 0 && (
        <ul className="mt-5 list-disc space-y-2 pl-5 text-base leading-7 text-body-dark">
          {items.map((item) => <li key={item}>{item}</li>)}
        </ul>
      )}
      {children && <div className="mt-5">{children}</div>}
    </section>
  )
}

export default CaseStudySection
