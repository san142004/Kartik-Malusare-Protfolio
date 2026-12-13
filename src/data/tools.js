const groups = [
  ['Advertising Platforms', 'layers', [
    ['Google Ads', 'google-ads', 'Learning search campaigns, keywords and bidding.', 'Fundamentals'],
    ['Meta Ads Manager', 'meta', 'Running lead generation campaigns and managing audiences.', 'Junior Level'],
    ['LinkedIn Ads', 'linkedin', 'Understanding ad formats, campaign objectives and audience targeting.', 'Fundamental Knowledge'],
  ]],
  ['Research & Planning', 'search', [
    ['Google Trends', 'google-trends', 'Finding trending topics and market interests.', 'Beginner / Exploring'],
    ['Google Keyword Planner', 'google-ads', 'Finding keywords and checking search volume.', 'Beginner / Exploring'],
    ['Meta Ad Library', 'meta', 'Explore public ad creatives and messaging.', 'Beginner / Exploring'],
  ]],
  ['Analytics & Reporting', 'chart', [
    ['Google Analytics 4 (GA4)', 'google-analytics', 'Understanding website traffic and user behaviour.', 'Beginner / Exploring'],
    ['Looker Studio', 'looker-icon', 'Build visual reports from marketing data.', 'Beginner / Exploring'],
    ['Google Sheets', 'googlesheets', 'Organising campaign data and tracking results.', 'Beginner / Exploring'],
  ]],
  ['Tracking & Automation', 'tag', [
    ['Google Tag Manager (GTM)', 'google-tag-manager', 'Learning website and conversion tracking.', 'Beginner / Exploring'],
    ['Meta Pixel', 'meta', 'Understand website events associated with Meta advertising.', 'Beginner / Exploring'],
    ['n8n', 'n8n-icon', 'Learning AI automation and connecting workflows.', 'Learning in Progress'],
  ]],
  ['Creative & Content', 'palette', [
    ['CapCut', 'capcut', 'Basic video editing for reels and social media content.', 'Basic Video Editing'],
    ['ChatGPT', 'openai-icon', 'Helping with research, ad copy and marketing ideas.', 'Beginner / Exploring'],
  ]],
]

export const tools = groups.flatMap(([category, fallbackIcon, entries]) =>
  entries.map(([name, icon, purpose, status]) => ({
    id: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    name, category, fallbackIcon, purpose,
    logoPath: icon ? '/images/tools/' + icon + '.svg' : '',
    status: status || 'Beginner / Exploring',
  })),
)
