import { useLayoutEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { campaigns, limitedMotion } from '../data/campaigns.js'
import useSectionTimeline, { sectionMotion } from '../hooks/useSectionTimeline.js'
import useScrollProgress from '../hooks/useScrollProgress.js'
import Navbar from '../components/layout/Navbar.jsx'
import Footer from '../components/layout/Footer.jsx'
import Container from '../components/ui/Container.jsx'
import SEO from '../components/seo/SEO.jsx'
import CampaignReports from '../components/projects/CampaignReports.jsx'
import CampaignMetricCard from '../components/projects/CampaignMetricCard.jsx'
import CampaignComparison from '../components/projects/CampaignComparison.jsx'
import CampaignScreenshotGallery from '../components/projects/CampaignScreenshotGallery.jsx'
import CampaignNavigation from '../components/projects/CampaignNavigation.jsx'
import NotFound from './NotFound.jsx'

function reveal(timeline, select) {
  timeline.from(select('.cm-intro > *, .cm-kpis button'), { ...sectionMotion.item, stagger: 0.045 })
}

function Study({ campaign, index }) {
  const main = useSectionTimeline(reveal, !limitedMotion, true)
  const progress = useRef(null)
  const [active, setActive] = useState(campaign.results[0])
  useScrollProgress(main, progress, 'top top', 'bottom bottom')
  useLayoutEffect(() => {
    main.current.focus({ preventScroll: true })
  }, [main])

  return (
    <>
      <SEO title={campaign.title + ' | Marketing Portfolio'} description={campaign.shortDescription} />
      <Navbar />
      <div className="case-reading-bar" aria-hidden="true"><span ref={progress} /></div>
      <main ref={main} tabIndex={-1} id="main-content" className="cm cm-study" data-theme={campaign.theme} data-limited={Boolean(limitedMotion)}>
        <Container>
          <Link className="cm-back" to="/#projects"><ArrowLeft size={18} aria-hidden="true" />Back to Featured Campaign Work</Link>
          <header className="cm-intro">
            <p className="cm-meta">Campaign 0{index + 1} · {campaign.resultType}</p>
            <p>{campaign.name}</p>
            <h1>{campaign.title}</h1>
            <strong>{campaign.date} · {campaign.platforms[0]}</strong>
            {campaign.brand && <p>{campaign.brand} · {campaign.focus} · {campaign.status}</p>}
          </header>
          <div className="case-body cm-grid">
            <section><h2>Campaign overview</h2><p>{campaign.overview}</p></section>
            <section><h2>Campaign objectives</h2><ul>{campaign.objectives.map(item => <li key={item}>{item}</li>)}</ul></section>
          </div>
          <section>
            <h2>Campaign performance</h2>
            {campaign.note && <p className="cm-note">* {campaign.note}</p>}
            <div className="cm-kpis" role="group" aria-label="Reported results">
              {campaign.results.map(metric => (
                <CampaignMetricCard showIcon={Boolean(campaign.brand)} key={metric.id} metric={metric} active={active === metric} onSelect={setActive} />
              ))}
            </div>
            <p aria-live="polite">{active.detail}</p>
          </section>
          {campaign.earlier && <CampaignReports campaign={campaign} />}
          <CampaignComparison campaign={campaign} />
          <div className="cm-grid">
            <section><h2>Performance analysis</h2>{campaign.analysis.map(item => <p key={item}>{item}</p>)}</section>
            <section><h2>Key learnings</h2><ul>{campaign.learnings.map(item => <li key={item}>{item}</li>)}</ul></section>
          </div>
          <section><h2>Campaign evidence and screenshots</h2><CampaignScreenshotGallery evidence={campaign.evidence} screenshots={campaign.screenshots} /></section>
          <CampaignNavigation index={index} />
        </Container>
      </main>
      <Footer />
    </>
  )
}

export default function CampaignCaseStudy() {
  const { slug } = useParams()
  const index = campaigns.findIndex(item => item.path === '/campaigns/' + slug)
  return index < 0 ? <NotFound /> : <Study key={slug} campaign={campaigns[index]} index={index} />
}
