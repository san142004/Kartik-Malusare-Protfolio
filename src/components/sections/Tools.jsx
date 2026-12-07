import { publicAssetUrl } from '../../utils/urls.js'
import { useState } from 'react'
import { ChartNoAxesCombined, Layers, Network, Palette, Search, Table2, Tag, Wrench } from 'lucide-react'
import Container from '../ui/Container.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import PremiumIcon from '../ui/PremiumIcon.jsx'
import { tools } from '../../data/tools.js'
import useSectionTimeline, { sectionMotion } from '../../hooks/useSectionTimeline.js'
import { motion } from '../../utils/animationConfig.js'

const fallbackIcons = new Map([
  ['chart', ChartNoAxesCombined], ['layers', Layers], ['palette', Palette],
  ['search', Search], ['table', Table2], ['tag', Tag],
])

function ToolCard({ tool, grouped = false }) {
  const [failedLogo, setFailedLogo] = useState(null)
  const Icon = fallbackIcons.get(tool.fallbackIcon) ?? Wrench
  const Heading = grouped ? 'h4' : 'h3'

  return (
    <article className="tool-node" data-tool-node>
      {tool.logoPath && tool.logoPath !== failedLogo ? (
        <span className="tool-node__image" aria-hidden="true">
          <img src={publicAssetUrl(tool.logoPath)} alt="" width="192" height="96" loading="lazy" decoding="async"
            onError={() => setFailedLogo(tool.logoPath)} />
        </span>
      ) : (
        <PremiumIcon icon={Icon} size="sm" tone="dark" className="tool-node__image" iconSize={19} />
      )}
      <div className="tool-node__copy">
        <Heading>{tool.name}</Heading>
        {!grouped && tool.category && <p>{tool.category}</p>}
        {tool.isDemo && <span className="sr-only">Demo tool placeholder</span>}
      </div>
    </article>
  )
}

function animateTools(timeline, select) {
  timeline
    .from(select('.section-heading__title'), sectionMotion.heading, 0)
    .from(select('.tools-ecosystem__core'), { scale: 0.94, opacity: 0.65, duration: motion.duration.reveal }, 0.08)
    .from(select('.tools-ecosystem__orbit'), { opacity: 0, duration: motion.duration.reveal }, 0.14)
    .fromTo(select('.tools-ecosystem__branch'), { strokeDashoffset: 1 },
      { strokeDashoffset: 0, duration: motion.duration.reveal }, 0.17)
    .from(select('[data-tool-node]'), { ...sectionMotion.item, stagger: { amount: 0.23 } }, 0.23)
    .from(select('.tool-cluster__label'), { ...sectionMotion.item, stagger: { amount: 0.11 } }, 0.36)
}

function Tools({ items = tools }) {
  const ref = useSectionTimeline(animateTools, items.length > 0)
  if (!items.length) return null

  const categories = new Map()
  for (const tool of items) {
    const category = tool.category || 'Other tools'
    if (!categories.has(category)) categories.set(category, [])
    categories.get(category).push(tool)
  }

  return (
    <section ref={ref} id="tools" className="ecosystem-tools" aria-labelledby="tools-heading">
      <Container>
        <SectionHeading id="tools-heading" number="03" eyebrow="Connected intelligence" title="My Digital Ecosystem"
          description="Platforms and tools for campaign management, analytics, and creative execution." theme="dark" layout="split" />

        <div className="tools-ecosystem">
          <div className="tools-ecosystem__hub">
            <svg className="tools-ecosystem__orbit" viewBox="0 0 300 300" fill="none" aria-hidden="true">
              <circle cx="150" cy="150" r="137" stroke="currentColor" strokeDasharray="2 7" />
              <circle cx="150" cy="150" r="110" stroke="currentColor" opacity=".43" />
              <ellipse cx="150" cy="150" rx="143" ry="77" transform="rotate(-36 150 150)" stroke="currentColor" opacity=".58" />
              <path d="M150 7v21m0 244v21M7 150h21m244 0h21" stroke="currentColor" />
              <circle cx="261" cy="70" r="3" fill="currentColor" />
              <circle cx="39" cy="230" r="3" fill="currentColor" />
            </svg>
            <div className="tools-ecosystem__core">
              <PremiumIcon icon={Network} tone="dark" size="sm" iconSize={20} />
              <p>Digital<br />Marketing</p>
            </div>
          </div>
          <ul className="tools-ecosystem__clusters" aria-label="Tool categories">
            {[...categories].map(([category, entries]) => (
              <li className="tool-cluster" key={category}>
                <svg className="tool-cluster__connector" viewBox="0 0 120 24" preserveAspectRatio="none" aria-hidden="true">
                  <path className="tools-ecosystem__branch" d="M0 12h62l13 9h45" pathLength="1" fill="none" stroke="currentColor" />
                </svg>
                <h3 className="tool-cluster__label">{category}</h3>
                <ul className="tool-cluster__nodes">
                  {entries.map((tool) => <li key={tool.id}><ToolCard tool={tool} grouped /></li>)}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}

export { ToolCard }
export default Tools
