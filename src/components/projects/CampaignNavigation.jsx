import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { campaigns } from '../../data/campaigns.js'

export default function CampaignNavigation({ index }) {
  const previous = campaigns.at(index - 1)
  const next = campaigns[(index + 1) % campaigns.length]
  return (
    <nav className="cm-row cm-navigation" aria-label="Campaign navigation">
      <Link to={previous.path}><ArrowLeft aria-hidden="true" />Previous campaign</Link>
      <Link to={next.path}>Next campaign<ArrowRight aria-hidden="true" /></Link>
    </nav>
  )
}
