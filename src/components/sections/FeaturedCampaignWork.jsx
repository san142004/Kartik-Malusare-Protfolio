import { useLayoutEffect, useState } from 'react'
import { ScrollTrigger } from '../../utils/gsap.js'
import { campaigns, introduction, limitedMotion } from '../../data/campaigns.js'
import useSectionTimeline, { sectionMotion } from '../../hooks/useSectionTimeline.js'
import Container from '../ui/Container.jsx'
import ProjectFilter from '../projects/ProjectFilter.jsx'
import CampaignCard from '../projects/CampaignCard.jsx'
import CampaignStats from '../projects/CampaignStats.jsx'

import CampaignComparison from '../projects/CampaignComparison.jsx'

const all = 'All Projects'

function reveal(timeline, select) {
  timeline.from(select('.cm-intro, .cm-stats > div, .cm-card'), { ...sectionMotion.item, stagger: 0.05 })
}

export default function FeaturedCampaignWork({ items = campaigns }) {
  const [selected, setSelected] = useState(all)
  const ref = useSectionTimeline(reveal, !limitedMotion && items.length > 0)
  useLayoutEffect(() => {
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => cancelAnimationFrame(frame)
  }, [selected])
  if (!items.length) return null
  const filtered = items.filter(item => selected === all || selected === item.type)
  return (
    <section ref={ref} id="projects" className="cm" data-limited={Boolean(limitedMotion)} aria-labelledby="projects-heading">
      <Container>
        <header className="cm-intro">
          <p className="cm-meta">{introduction.eyebrow}</p>
          <h2 id="projects-heading">{introduction.heading}</h2>
          <strong>{introduction.subtitle}</strong>
          <p>{introduction.description}</p>
        </header>
        <CampaignStats />
        <ProjectFilter categories={[all, ...new Set(items.map(item => item.type))]} selected={selected}
          onSelect={setSelected} resultCount={filtered.length} />
        <div className="cm-grid cm-cards">
          {filtered.map(item => <CampaignCard key={item.id} campaign={item}
            number={String(items.indexOf(item) + 1).padStart(2, '0')} />)}
          {!filtered.length && <p>No projects are available for this category.</p>}
        </div>
        <CampaignComparison />
      </Container>
    </section>
  )
}
