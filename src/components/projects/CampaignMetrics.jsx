function CampaignMetrics({ metrics = [] }) {
  const verified = metrics.filter((metric) => metric.verificationStatus === 'verified' && metric.value !== null)
  if (verified.length === 0) {
    return (
      <aside className="rounded-md border border-border-light bg-white p-5 text-sm leading-6 text-body-dark" aria-label="Campaign results status">
        Verified campaign results are awaiting client approval. No unverified values are displayed.
      </aside>
    )
  }

  return (
    <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {verified.map((metric) => (
        <div key={metric.id} className="rounded-md border border-border-light bg-white p-4">
          <dt className="text-xs font-bold uppercase tracking-wider text-accent-dark">{metric.label}</dt>
          <dd className="mt-2 font-heading text-2xl font-bold text-primary">
            {metric.value}{metric.unit || ''}
          </dd>
          {metric.description && <p className="mt-2 text-xs text-body-dark">{metric.description}</p>}
        </div>
      ))}
    </dl>
  )
}

export default CampaignMetrics
