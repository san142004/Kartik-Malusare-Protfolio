import { Radar, Layers, IndianRupee, Eye, Users, CreditCard, Infinity as Meta } from 'lucide-react'
import { stats, totalsNote } from '../../data/campaigns.js'
import AnimatedCounter from './AnimatedCounter.jsx'

const icons = { reach: Radar, campaigns: Layers, spend: IndianRupee, impressions: Eye, leads: Users, payments: CreditCard, platform: Meta }

export default function CampaignStats() {
  return (
    <div>
      <dl className="cm-stats" aria-label="Overall campaign performance">
        {stats.map(metric => {
          const Icon = icons[metric.id]
          return <div key={metric.id}>
            <dt><Icon size={19} aria-hidden="true" />{metric.label}</dt>
            <dd><AnimatedCounter metric={metric} />{metric.derived && <sup>*</sup>}</dd>
          </div>
        })}
      </dl>
      <p className="cm-note">* {totalsNote}</p>
    </div>
  )
}
