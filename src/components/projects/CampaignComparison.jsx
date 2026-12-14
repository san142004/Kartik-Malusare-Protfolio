import { useState } from 'react'
import { campaigns, comparisonMetrics, metricFor, formatMetric, pendingNote, limitedMotion } from '../../data/campaigns.js'
import useSectionTimeline from '../../hooks/useSectionTimeline.js'
import BudgetDistributionChart from './BudgetDistributionChart.jsx'

function reveal(timeline, select) {
  timeline.from(select('.cm-bar'), { scaleX: 0, duration: 0.7, stagger: 0.08 })
    .from(select('.cm-ring circle'), { strokeDasharray: '0 100', duration: 0.9, ease: 'power2.out' }, 0)
}

export default function CampaignComparison({ campaign }) {
  const ref = useSectionTimeline(reveal, !limitedMotion)
  const [selected, setSelected] = useState('spend')
  const [tip, setTip] = useState(null)
  const values = campaigns.map(item => metricFor(item, selected))
  const maximum = Math.max(...values.map(metric => metric.value))
  const Heading = campaign ? 'h2' : 'h3'
  return (
    <section ref={ref} className="cm-comparison">
      <Heading>Campaign Comparison</Heading>
      <div className="cm-grid">
        <div className="cm-box">
          <div role="group" aria-label="Comparison metric" className="cm-select">
            {comparisonMetrics.map(id => (
              <button key={id} aria-pressed={selected === id} onClick={() => { setSelected(id); setTip(null) }}>
                {id === 'spend' ? 'Ad Spend' : metricFor(campaigns[0], id).label}
              </button>
            ))}
          </div>
          <div aria-live="polite">
            {campaigns.map((item, index) => {
              const metric = values[index]
              return (
                <div className="cm-series" key={item.id} data-theme={item.theme}>
                  <button className="cm-row" aria-expanded={tip === item.id}
                    onPointerEnter={event => { if (event.pointerType === 'mouse') setTip(item.id) }}
                    onPointerLeave={() => setTip(null)} onFocus={() => setTip(item.id)} onBlur={() => setTip(null)}
                    onKeyDown={event => { if (event.key === 'Escape') setTip(null) }}
                    onClick={() => setTip(item.id)}>
                    <span>{item.type}{campaign === item && ' · Current'}</span>
                    <b>{formatMetric(metric)}{metric.derived && '*'}</b>
                    <span className="cm-track"><span className="cm-bar" style={{ width: 100 * metric.value / maximum + '%' }} /></span>
                  </button>
                  {tip === item.id && <span className="cm-tip" role="tooltip">{metric.detail}</span>}
                </div>
              )
            })}
          </div>
          <p className="cm-note">Each bar starts at zero. The longer bar marks the larger value. Reach is reported separately for each campaign.</p>
        </div>
        <BudgetDistributionChart />
      </div>
      <p className="cm-note">* {pendingNote}</p>
    </section>
  )
}
