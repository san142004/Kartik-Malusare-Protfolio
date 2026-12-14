import { campaigns, stats, metricFor, formatMetric } from '../../data/campaigns.js'
import AnimatedCounter from './AnimatedCounter.jsx'

const total = stats.find(metric => metric.id === 'spend')
const segments = campaigns.map(item => {
  const spend = metricFor(item, 'spend')
  return { item, spend, share: 100 * spend.value / total.value }
})

export default function BudgetDistributionChart() {
  return (
    <figure className="cm-box cm-budget">
      <figcaption>Advertising Budget Distribution</figcaption>
      <div className="cm-ring">
        <svg viewBox="0 0 120 120" aria-hidden="true">
          {segments.map(({ item, share }, index) => (
            <circle key={item.id} data-theme={item.theme} cx="60" cy="60" r="51" fill="none" strokeWidth="11"
              pathLength="100" strokeDasharray={share + ' 100'}
              strokeDashoffset={-segments.slice(0, index).reduce((sum, part) => sum + part.share, 0)} />
          ))}
        </svg>
        <div><small>Combined ad spend</small><strong><AnimatedCounter metric={total} /></strong></div>
      </div>
      {segments.map(({ item, spend, share }) => (
        <div className="cm-row" key={item.id} data-theme={item.theme}>
          <span>{item.type}</span><b>{formatMetric(spend)} · {share.toFixed(2)}%</b>
        </div>
      ))}
    </figure>
  )
}
