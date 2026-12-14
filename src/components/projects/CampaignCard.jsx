import { ArrowUpRight, Megaphone, Users, CreditCard } from 'lucide-react'
import { Link } from 'react-router-dom'
import Card from '../ui/Card.jsx'
import useMagneticInteraction from '../../hooks/useMagneticInteraction.js'
import AnimatedCounter from './AnimatedCounter.jsx'

export default function CampaignCard({ campaign, number }) {
  const arrow = useMagneticInteraction()
  const [outcome, cost, ...rest] = campaign.results
  const highlight = rest.find(metric => metric.id === (outcome.id === 'reach' ? 'impressions' : 'reach'))
  const Icon = outcome.id === 'leads' ? Users : outcome.id === 'reach' ? Megaphone : CreditCard
  return (
    <Card variant="spotlight" className="cm-card" data-theme={campaign.theme} data-layout={campaign.featured ? 'featured' : 'standard'}>
      <div className="cm-row cm-meta"><span>Campaign <b>{number}</b></span>{campaign.date}</div>
      <p className="cm-name">{campaign.name}</p>
      <h3>{campaign.title}</h3>
      <p>{campaign.platforms[0]} · {campaign.resultType}</p>
      <div className="cm-result">
        <Icon aria-hidden="true" />
        <div><strong><AnimatedCounter metric={outcome} /></strong>{outcome.cardLabel ?? outcome.label}</div>
        <div><strong><AnimatedCounter metric={cost} />{cost.derived && '*'}</strong>{cost.id === 'cpl' ? 'CPL' : cost.label}</div>
        <div><strong><AnimatedCounter metric={highlight} /></strong>{highlight.label}</div>
      </div>
      <dl className="cm-metrics">
        {rest.filter(metric => metric !== highlight).map(metric => <div key={metric.id}>
          <dt>{metric.label}{metric.derived && '*'}</dt><dd><AnimatedCounter metric={metric} /></dd>
        </div>)}
      </dl>
      <p className="cm-note">Calculated metrics include frequency and CPM.</p>
      {campaign.note && <p className="cm-note">* {campaign.note} Purchases are unconfirmed.</p>}
      <Link to={campaign.path} aria-label={'View Case Study: ' + campaign.title} className="cm-row cm-link">
        View Case Study
        <span ref={arrow} className="showcase-link__icon" data-magnetic aria-hidden="true"><ArrowUpRight size={20} /></span>
      </Link>
    </Card>
  )
}
