function CaseStudySection({ number, heading, children, paragraphs, items }) {
  return (
    <section className="case-chapter">
      <div className="case-chapter__headline">
        <span className="journey-label" aria-hidden="true">{number}</span>
        <h2>{heading}</h2>
      </div>
      <div className="case-chapter__copy" data-case-copy>
        {paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        {!!items?.length && (
          <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
        )}
        {children}
      </div>
    </section>
  )
}

export default CaseStudySection
