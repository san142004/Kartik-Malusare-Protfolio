import { projects } from './projects.js'

export const introduction = {
  eyebrow: 'Selected campaigns',
  heading: 'Featured Campaign Work',
  subtitle: 'Real Campaigns. Measurable Results.',
  description: 'Explore real-world Meta Ads campaigns across lead generation, payment-focused advertising and brand awareness, supported by measurable performance data and campaign insights.',
}

export const screenshotTypes = ['Campaign Overview', 'Ad Set Performance', 'Performance Reports', 'Ad Creatives', 'Campaign Results']
export const pendingNote = 'November spend, impressions and cost per result are estimates pending verification. The supplied CPM is ₹150.29. Spend and impressions imply ₹150.27.'
export const totalsNote = 'Total spend and impressions include November estimates pending verification.'
export const comparisonMetrics = ['spend', 'reach', 'impressions', 'cpm', 'frequency']
export const limitedMotion = typeof navigator !== 'undefined' && (navigator.deviceMemory <= 2 || navigator.hardwareConcurrency <= 2 || navigator.connection?.saveData)

function cpm(value) {
  return { id: 'cpm', label: 'CPM', value, decimals: 2, prefix: '₹', calculated: true, detail: 'Cost per thousand impressions, calculated as spend divided by impressions times 1,000.' }
}

const awarenessReach = 411564
const awarenessSpend = 1240.52
const awarenessImpressions = 459684
const primaryPeriod = '20 November 2026 – 3 December 2026'
const earlierPeriod = '27 October 2026 – 25 November 2026'
const [lead, payment] = projects
export const campaigns = [
  {
    ...lead,
    path: '/campaigns/webinar-lead-generation',
    type: 'Lead Generation',
    verificationStatus: 'reported',
    name: 'Webinar Leads | 6 Dec',
    resultType: 'Leads (Form)',
    theme: 'blue',
    overview: 'A Meta Ads campaign focused on generating leads from potential webinar attendees through form submissions. The campaign demonstrates the relationship between audience reach, advertising investment and lead acquisition costs.',
    objectives: ['Generate webinar leads through form submissions.', 'Reach potential webinar attendees.', 'Monitor lead acquisition costs.', 'Evaluate advertising budget efficiency.'],
    results: [...lead.reportedResults.map(metric => {
      if (metric.id === 'leads') return { ...metric, label: 'Form Leads', detail: 'Webinar leads recorded through form submissions.' }
      if (metric.id === 'frequency') return { ...metric, calculated: true }
      return metric
    }), cpm(59.13)],
    analysis: [
      'The campaign generated 156 form leads with a total advertising spend of ₹2,714.35, achieving an average cost per lead of ₹17.40.',
      'The advertisements reached 38,123 people and generated 45,901 impressions, with an average frequency of 1.20 and a CPM of ₹59.13.',
    ],
    learnings: ['Lead generation performance measurement.', 'Cost per lead analysis.', 'CPM and frequency analysis.', 'Advertising budget evaluation.', 'Data-driven campaign performance assessment.'],
  },
  {
    ...payment,
    path: '/campaigns/webinar-payment',
    type: 'Payment Results',
    verificationStatus: 'pending',
    note: pendingNote,
    name: 'Webinar | 26.11.2026',
    resultType: 'Payment',
    theme: 'violet',
    objectives: ['Generate payment-related results.', 'Increase webinar visibility.', 'Monitor cost per result.', 'Evaluate campaign performance using measurable advertising data.'],
    overview: 'A Meta Ads campaign focused on webinar promotion and payment-related results. The campaign provides insights into advertising expenditure, result acquisition costs and audience exposure.',
    results: [
      { id: 'payments', label: 'Payment Results', value: 765, detail: 'Reported payment events. Purchase completion is unconfirmed.' },
      { id: 'cpr', label: 'Cost per result', value: 7.96, prefix: '₹', decimals: 2, derived: true, detail: 'Estimated spend divided by 765 reported payment results.' },
      { id: 'spend', label: 'Amount spent', value: 6090.30, prefix: '₹', decimals: 2, derived: true, detail: 'Combined spend less the December campaign spend.' },
      { id: 'impressions', label: 'Impressions', value: 40529, derived: true, detail: 'Combined impressions less December impressions.' },
      { id: 'reach', label: 'Reach', value: 32016, detail: 'People who saw the ad at least once.' },
      { id: 'frequency', label: 'Frequency', value: 1.27, decimals: 2, calculated: true, detail: 'Average number of impressions per person reached.' },
      cpm(150.29),
    ],
    analysis: [
      'The campaign recorded 765 payment results with a total advertising spend of ₹6,090.30, resulting in an average cost per result of ₹7.96.',
      'The campaign reached 32,016 people and generated 40,529 impressions, with an average frequency of 1.27 and a CPM of ₹150.29.',
      'Payment results do not confirm completed purchases or revenue.',
    ],
    learnings: ['Payment-focused campaign performance analysis.', 'Cost per result measurement.', 'Advertising expenditure analysis.', 'CPM and frequency evaluation.', 'Understanding campaign result tracking and reporting.'],
  },
  {
    id: 'azurro-brand-awareness',
    path: '/campaigns/azurro-brand-awareness',
    name: "Azurro's 20 Nov Boosting Awareness campaign",
    title: "Azurro's Brand Awareness Campaign",
    brand: "Azurro's",
    type: 'Brand Awareness',
    focus: 'Brand Awareness & Audience Reach',
    resultType: 'Reach',
    theme: 'emerald',
    platforms: ['Meta Ads Manager'],
    date: primaryPeriod,
    status: 'Ongoing at the time of the report',
    verificationStatus: 'reported',
    shortDescription: "Explore Azurro’s Meta Ads awareness campaign through audience reach, cost per 1,000 people reached, impressions and frequency.",
    overview: "A Meta Ads brand awareness campaign for Azurro's focused on increasing brand visibility and reaching a broad audience through paid advertising. The campaign demonstrates how awareness-focused advertising performance can be evaluated through audience reach, impressions, frequency and advertising costs.",
    objectives: [
      'Increase brand awareness and visibility.',
      'Reach a broad audience through Meta advertising.',
      'Monitor the cost per 1,000 people reached.',
      'Evaluate advertising expenditure and audience exposure.',
      'Analyse awareness campaign performance.',
    ],
    results: [
      { id: 'reach', label: 'Audience Reach', cardLabel: 'People Reached', value: awarenessReach, detail: 'Over 4.11 lakh people saw the ads during the primary reporting period.' },
      { id: 'costReach', label: 'Cost per 1,000 people reached', value: 3.01, prefix: '₹', decimals: 2, detail: 'Advertising spend per thousand people reached. CPM instead counts impressions, including repeat displays.' },
      { id: 'impressions', label: 'Impressions', value: awarenessImpressions, detail: 'Over 4.59 lakh ad displays, including repeat views.' },
      { id: 'spend', label: 'Amount spent', value: awarenessSpend, prefix: '₹', decimals: 2, detail: 'Advertising expenditure for the primary reporting period only.' },
      { id: 'budget', label: 'Daily budget', value: 100, prefix: '₹', decimals: 2, detail: 'Daily campaign budget at the time of the report. Actual spend can vary by day.' },
      { id: 'frequency', label: 'Frequency', value: Number((awarenessImpressions / awarenessReach).toFixed(2)), decimals: 2, calculated: true, detail: 'Average impressions per person, calculated by dividing impressions by reach.' },
      cpm(Number((1000 * awarenessSpend / awarenessImpressions).toFixed(2))),
      { id: 'bid', label: 'Bid strategy', value: 'Highest Volume', detail: 'Bidding strategy recorded in the primary campaign report.' },
    ],
    analysis: [
      'The campaign reached 411,564 people and generated 459,684 impressions with a total advertising expenditure of ₹1,240.52.',
      'The reported cost per 1,000 people reached was ₹3.01, while the calculated cost per 1,000 impressions (CPM) was approximately ₹2.70.',
      'The calculated average frequency was 1.12, indicating relatively limited repeated audience exposure during the reporting period.',
    ],
    learnings: [
      'Understanding brand awareness campaigns.',
      'Reach-based campaign performance measurement.',
      'Cost per 1,000 people reached analysis.',
      'CPM and frequency analysis.',
      'Daily budget and advertising expenditure evaluation.',
      'Understanding the Highest Volume bidding strategy.',
      'Analysing campaign performance across reporting periods.',
    ],
    earlier: {
      date: earlierPeriod,
      status: 'Active at the time of the screenshot',
      values: { reach: 213783, costReach: 2.36, spend: 503.56 },
      adSets: 1, ads: 1,
    },
    evidence: [
      { type: 'Campaign Performance Report', caption: primaryPeriod + ' · Reach, cost per result, budget, spend, impressions and bidding strategy.' },
      { type: 'Earlier Performance Overview', caption: earlierPeriod + ' · Reach, cost per result, spend and the reach graph.' },
    ],
    screenshots: [],
  },
]

export function metricFor(campaign, id) {
  return campaign.results.find(metric => metric.id === id)
}

function combined(id, label) {
  const value = campaigns.reduce((sum, campaign) => sum + metricFor(campaign, id).value, 0)
  return { ...metricFor(campaigns[0], id), label, value, derived: true }
}

export const stats = [
  { id: 'campaigns', label: 'Total Campaigns', value: campaigns.length },
  combined('spend', 'Combined Ad Spend'),
  combined('impressions', 'Combined Impressions'),
  { ...metricFor(campaigns[0], 'leads'), label: 'Form Leads Generated' },
  { ...metricFor(campaigns[1], 'payments'), label: 'Payment Results' },
  ...campaigns.filter(item => item.resultType === 'Reach').map(item => ({
    ...metricFor(item, 'reach'), label: 'Awareness Campaign Reach',
  })),
  { id: 'platform', label: 'Advertising Platform', value: 'Meta Ads' },
]

export function formatMetric(metric, value = metric.value) {
  const digits = metric.decimals ?? 0
  return (metric.prefix ?? '') + value.toLocaleString('en-US', { minimumIntegerDigits: metric.id === 'campaigns' ? 2 : 1, minimumFractionDigits: digits, maximumFractionDigits: digits })
}
