import { Users, Eye, Radar, Wallet, CalendarDays, Repeat, ChartColumn, Gavel } from 'lucide-react'
import { formatMetric } from '../../data/campaigns.js'
import AnimatedCounter from './AnimatedCounter.jsx'

const icons = { reach: Users, impressions: Eye, costReach: Radar, spend: Wallet, budget: CalendarDays, frequency: Repeat, cpm: ChartColumn, bid: Gavel }

export default function CampaignMetricCard({ metric, active, onSelect, showIcon }) {
  const Icon = icons[metric.id]
  return (
    <button className="cm-box" aria-pressed={active}
      aria-label={metric.label + ' ' + formatMetric(metric) + (metric.derived ? ' pending verification' : '')}
      onClick={() => onSelect(metric)}>
      {showIcon && Icon && <Icon size={20} aria-hidden="true" />}
      {metric.label}{metric.derived && ' *'}
      <strong><AnimatedCounter metric={metric} /></strong>
      {metric.calculated && <small>Calculated</small>}
    </button>
  )
}
