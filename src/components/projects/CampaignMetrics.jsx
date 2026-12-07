function CampaignMetrics({ metrics, isDemo = false }) {
  const verified = isDemo ? [] : (metrics ?? []).filter((metric) =>
    metric?.verificationStatus === 'verified' && metric.approved !== false &&
    (typeof metric.value === 'number' ? Number.isFinite(metric.value) : typeof metric.value === 'string' && metric.value.trim()),
  )

  if (!verified.length) {
    return (
      <aside className="case-results" aria-label="Campaign results status">
        Verified campaign results are awaiting client approval.
      </aside>
    )
  }

  return (
    <dl className="case-metrics">
      {verified.map((metric) => (
        <div key={metric.id}>
          <dt className="journey-label">{metric.label}</dt>
          <dd>{metric.value}{metric.unit || ''}</dd>
          {metric.description && <dd className="case-metrics__description">{metric.description}</dd>}
        </div>
      ))}
    </dl>
  )
}

export default CampaignMetrics
