function ProjectFilter({ categories, selected, onSelect, resultCount }) {
  return (
    <div className="showcase-filter">
      <div className="showcase-filter__options" role="group" aria-label="Filter projects by category">
        {categories.map((category) => (
          <button key={category} type="button" aria-pressed={selected === category} onClick={() => onSelect(category)}>
            {category}
          </button>
        ))}
      </div>
      <p className="journey-label" aria-live="polite" aria-atomic="true">
        {resultCount} {resultCount === 1 ? 'project' : 'projects'} shown
      </p>
    </div>
  )
}

export default ProjectFilter
