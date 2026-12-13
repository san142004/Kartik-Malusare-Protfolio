import { useEffect, useRef } from 'react'
import { useNavigationType, useParams } from 'react-router-dom'
import Navbar from '../components/layout/Navbar.jsx'
import Container from '../components/ui/Container.jsx'
import CaseStudyHeader from '../components/projects/CaseStudyHeader.jsx'
import CaseStudySection from '../components/projects/CaseStudySection.jsx'
import PerformancePanel from '../components/projects/PerformancePanel.jsx'
import CampaignMetrics from '../components/projects/CampaignMetrics.jsx'
import ProjectGallery from '../components/projects/ProjectGallery.jsx'
import RelatedProjects from '../components/projects/RelatedProjects.jsx'
import Footer from '../components/layout/Footer.jsx'
import NotFound from './NotFound.jsx'
import { projects } from '../data/projects.js'
import SEO from '../components/seo/SEO.jsx'
import useSectionTimeline, { sectionMotion } from '../hooks/useSectionTimeline.js'
import useScrollProgress from '../hooks/useScrollProgress.js'
import { motion } from '../utils/animationConfig.js'

function animateHeader(timeline, select) {
  timeline.from(select('.case-header__intro'), { y: 6, duration: motion.duration.route }, 0)
  const artwork = select('[data-showcase-art]')
  if (artwork.length) timeline.fromTo(artwork, { clipPath: 'inset(0 0 8% 0)' },
    { clipPath: 'inset(0 0 0% 0)', duration: motion.duration.route }, 0.06)
}

function animateChapters(timeline, select) {
  timeline
    .from(select('.case-chapter__headline'), { ...sectionMotion.heading, stagger: { amount: 0.2 } }, 0)
    .from(select('[data-case-copy]'), { ...sectionMotion.item, stagger: { amount: 0.2 } }, 0.08)
  const gallery = select('.case-gallery figure')
  if (gallery.length) timeline.from(gallery, { ...sectionMotion.item, stagger: { amount: 0.18 } }, 0.12)
}

function CaseStudy({ project, number }) {
  const header = useSectionTimeline(animateHeader, true, true)
  const chapters = useSectionTimeline(animateChapters)
  const main = useRef(null)
  const progress = useRef(null)
  const navigationType = useNavigationType()

  useScrollProgress(main, progress, 'top top', 'bottom bottom')

  useEffect(() => {
    if (navigationType !== 'POP') window.scrollTo({ top: 0, behavior: 'instant' })
    main.current?.focus({ preventScroll: true })
  }, [navigationType])

  const screenshots = project.isDemo ? [] : (project.screenshots ?? []).filter((shot) =>
    shot?.src && (shot.approvalStatus === 'approved' || shot.approved === true) && shot.approved !== false,
  )
  const sections = [
    project.overview && { heading: 'Project Overview', paragraphs: [project.overview] },
    project.reportedResults && { heading: 'Campaign Performance', children: <PerformancePanel project={project} /> },
    project.objectives?.length > 0 && { heading: 'Campaign Objectives', items: project.objectives },
    project.strategy && { heading: 'Marketing Strategy', paragraphs: [project.strategy] },
    project.execution && { heading: 'Campaign Execution', paragraphs: [project.execution] },
    project.metrics?.some((metric) => metric.verificationStatus === 'verified' && metric.approved !== false) && { heading: 'Verified Results', children: <CampaignMetrics metrics={project.metrics} isDemo={project.isDemo} /> },
    screenshots.length > 0 && { heading: 'Project Gallery', children: <ProjectGallery screenshots={screenshots} /> },
    project.learnings?.length > 0 && { heading: 'Key Learnings', items: project.learnings },
  ].filter(Boolean)

  return (
    <>
      <SEO title={`${project.title} | Marketing Portfolio`} description={project.shortDescription || 'Marketing portfolio case study.'} />
      <Navbar />
      <div className="case-reading-bar" aria-hidden="true"><span ref={progress} /></div>
      <main ref={main} id="main-content" className="case-reading" tabIndex={-1} aria-labelledby="case-title">
        <div ref={header}><CaseStudyHeader project={project} number={number} /></div>
        <div className="case-body" ref={chapters}>
          <Container>
            {sections.map((section, index) => (
              <CaseStudySection key={section.heading} number={String(index + 1).padStart(2, '0')} {...section} />
            ))}
          </Container>
        </div>
        <RelatedProjects current={project} />
      </main>
      <Footer />
    </>
  )
}

function ProjectDetails() {
  const { slug } = useParams()
  const index = projects.findIndex((item) => item.slug === slug)
  const project = projects[index]

  if (!project) return <NotFound />
  return <CaseStudy key={project.id} project={project} number={String(index + 1).padStart(2, '0')} />
}

export default ProjectDetails
