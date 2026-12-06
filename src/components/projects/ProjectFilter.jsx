function ProjectFilter({ categories, selected, onSelect, resultCount }) {
  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={selected === category}
            onClick={() => onSelect(category)}
            className={`min-h-11 rounded-sm border px-4 py-2 text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-secondary ${
              selected === category
                ? 'border-secondary bg-secondary text-primary shadow-subtle'
                : 'border-white/20 text-ivory hover:border-secondary hover:text-secondary'
            }`}
          >
            {category}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {resultCount} projects shown
      </p>
    </div>
  )
}

export default ProjectFilter
