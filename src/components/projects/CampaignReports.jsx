import { formatMetric, metricFor } from '../../data/campaigns.js'

export default function CampaignReports({ campaign }) {
  const earlier = campaign.earlier
  return (
    <section className="cm-reports">
      <h2>Earlier Performance Snapshot</h2>
      <p>The reporting periods overlap. Only the primary report contributes to portfolio totals. The difference in reach cannot establish how many new people saw the ads.</p>
      <div className="cm-grid">
        {[campaign, earlier].map(report => (
          <div className="cm-box" key={report.date}>
            <h3>{report === earlier ? 'Earlier report' : 'Primary report'}</h3>
            <p>{report.date}</p>
            <dl>
              {Object.keys(earlier.values).map(id => {
                const metric = metricFor(campaign, id)
                return <div key={id}><dt>{metric.label}</dt><dd>{formatMetric(metric, report.values?.[id])}</dd></div>
              })}
              {report === earlier && <>
                <div><dt>Ad sets</dt><dd>{earlier.adSets}</dd></div>
                <div><dt>Ads</dt><dd>{earlier.ads}</dd></div>
              </>}
            </dl>
            <small>{report.status}</small>
          </div>
        ))}
      </div>
    </section>
  )
}
