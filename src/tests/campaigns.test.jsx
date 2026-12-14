import { render, screen } from '@testing-library/react'
import { campaigns, stats, formatMetric } from '../data/campaigns.js'
import CampaignScreenshotGallery from '../components/projects/CampaignScreenshotGallery.jsx'

it('keeps event counts independent and flags derived metrics', () => {
  expect(stats.map(item => formatMetric(item))).toEqual(['03', '₹10,045.17', '546,114', '156', '765', '411,564', 'Meta Ads'])
  expect(campaigns[0].results.map(item => formatMetric(item))).toEqual(['156', '₹17.40', '₹2,714.35', '45,901', '38,123', '1.20', '₹59.13'])
  expect(campaigns[1].verificationStatus).toBe('pending')
  expect(campaigns[1].results.map(item => formatMetric(item))).toEqual(['765', '₹7.96', '₹6,090.30', '40,529', '32,016', '1.27', '₹150.29'])
  expect(campaigns[1].results.filter(item => item.derived).map(item => item.id)).toEqual(['cpr', 'spend', 'impressions'])
  expect(campaigns.map(item => item.date)).toEqual(['06 December 2026', '26 November 2026', '20 November 2026 – 3 December 2026'])
})

it('does not render unapproved assets', () => {
  render(<CampaignScreenshotGallery screenshots={[{ type: 'Ad Creatives', src: '/draft.jpg', alt: 'Draft' }]} />)
  expect(screen.queryByRole('img')).toBeNull()
  expect(screen.getAllByText(/Placeholder/)).toHaveLength(5)
})

it('keeps the overlapping awareness snapshot outside the primary totals', () => {
  const awareness = campaigns[2]
  expect(awareness.results.map(item => formatMetric(item))).toEqual([
    '411,564', '₹3.01', '459,684', '₹1,240.52', '₹100.00', '1.12', '₹2.70', 'Highest Volume',
  ])
  expect(awareness.earlier.values).toEqual({ reach: 213783, costReach: 2.36, spend: 503.56 })
  expect(awareness.results.filter(item => item.calculated).map(item => item.id)).toEqual(['frequency', 'cpm'])
})
