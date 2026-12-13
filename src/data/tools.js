const groups = [
  ['Advertising Platforms', 'layers', [
    ['Google Ads', 'google-ads', 'Plan paid search campaigns and manage keyword bids.', true],
    ['Meta Ads Manager', 'meta', 'Set up audiences, objectives and lead campaigns.', true],
    ['TikTok Ads', 'tiktok-icon', 'Plan short-form video advertising.'],
  ]],
  ['Research & Planning', 'search', [
    ['Google Trends', 'google-trends', 'Compare search interest across regions and time periods.'],
    ['Google Keyword Planner', 'google-ads', 'Research search terms and estimate demand.'],
    ['Meta Ad Library', 'meta', 'Explore public ad creatives and messaging.'],
  ]],
  ['Analytics & Reporting', 'chart', [
    ['Google Analytics 4 (GA4)', 'google-analytics', 'Explore website traffic and conversion events.'],
    ['Looker Studio', 'looker-icon', 'Build visual reports from marketing data.'],
    ['Google Sheets', 'googlesheets', 'Organise spend and compare campaign results.'],
  ]],
  ['Tracking & Automation', 'tag', [
    ['Google Tag Manager (GTM)', 'google-tag-manager', 'Manage measurement tags and event triggers.'],
    ['Meta Pixel', 'meta', 'Understand website events associated with Meta advertising.'],
    ['n8n', 'n8n-icon', 'Connect tools and automate reporting tasks.'],
  ]],
  ['Creative & Content', 'palette', [
    ['Canva', 'canva', 'Design visual assets for social campaigns.'],
    ['ChatGPT', 'openai-icon', 'Explore messaging ideas and draft ad copy.'],
    ['CapCut', '', 'Edit short-form video content.'],
  ]],
]

export const tools = groups.flatMap(([category, fallbackIcon, entries]) =>
  entries.map(([name, icon, purpose, learning]) => ({
    id: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    name, category, fallbackIcon, purpose,
    logoPath: icon ? '/images/tools/' + icon + '.svg' : '',
    status: learning ? 'Currently learning' : 'To explore',
  })),
)
