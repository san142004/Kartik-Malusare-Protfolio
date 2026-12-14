export const projects = [
  {
    id: 'webinar-leads', slug: 'webinar-leads', title: 'Webinar Lead Generation Campaign',
    category: 'Meta Ads', date: '06 December 2026', platforms: ['Meta Ads Manager'],
    thumbnail: '/images/projects/brand-awareness.svg',
    thumbnailAlt: 'Illustration of a campaign reaching an audience',
    shortDescription: 'A Meta Ads campaign to generate webinar registrations and enquiries.',
    overview: 'The Webinar Leads campaign focused on attracting people interested in attending a webinar through Meta advertising.',
    objectives: ['Generate webinar registrations and enquiries.'],
    learnings: [
      'I learned how advertising spend and lead volume affect the average cost per lead.',
      'Reviewing reach alongside impressions helped me understand how frequently people saw the ads.',
    ],
    reportedResults: [
      { id: 'leads', label: 'Leads', value: 156, detail: 'Webinar enquiries and registrations attributed to this campaign.' },
      { id: 'cpl', label: 'Cost per lead', value: 17.40, decimals: 2, prefix: '₹', detail: 'Average advertising spend for each lead generated.' },
      { id: 'spend', label: 'Amount spent', value: 2714.35, decimals: 2, prefix: '₹', detail: 'Advertising spend for the December webinar campaign.' },
      { id: 'impressions', label: 'Impressions', value: 45901, detail: 'Total ad displays, including repeat views.' },
      { id: 'reach', label: 'Reach', value: 38123, detail: 'People who saw the ad at least once.' },
      { id: 'frequency', label: 'Frequency', value: 1.20, decimals: 2, detail: 'Average number of impressions per person reached.' },
    ],
    featured: true, isDemo: false, metrics: [], screenshots: [],
  },
  {
    id: 'webinar-november', slug: 'webinar-november', title: 'Webinar Payment Campaign', platforms: ['Meta Ads Manager'],
    layout: 'wide', category: 'Webinar', date: '26 November 2026',
    thumbnail: '/images/projects/performance-analytics.svg',
    thumbnailAlt: 'Illustration of campaign measurement paths',
    shortDescription: 'A separate webinar campaign with payment results as its reported outcome.',
    overview: 'This campaign recorded payment results. The December campaign measured leads, so the two outcomes are reported separately.',
    isDemo: false, metrics: [], screenshots: [],
  },
]
