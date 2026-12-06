import { useEffect, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { useParams } from 'react-router-dom'
import Navbar from '../components/layout/Navbar.jsx'
import Container from '../components/ui/Container.jsx'
import CaseStudyHeader from '../components/projects/CaseStudyHeader.jsx'
import CaseStudySection from '../components/projects/CaseStudySection.jsx'
import CampaignMetrics from '../components/projects/CampaignMetrics.jsx'
import ProjectGallery from '../components/projects/ProjectGallery.jsx'
import RelatedProjects from '../components/projects/RelatedProjects.jsx'
import Footer from '../components/layout/Footer.jsx'
import NotFound from './NotFound.jsx'
import { projects } from '../data/projects.js'
import SEO from '../components/seo/SEO.jsx'

function ProjectDetails() {
  const { slug } = useParams()
  const project = projects.find((item) => item.slug === slug)
  const rootRef = useRef(null)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
    document.title = project ? `${project.title} | Marketing Portfolio` : 'Project Not Found | Marketing Portfolio'
    return () => {
      document.title = 'Marketing Portfolio'
    }
  }, [project])

  useLayoutEffect(() => {
    const element = rootRef.current
    if (!project || !element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const context = gsap.context(() => {
      gsap.from('[data-case-reveal]', { opacity: 0, y: 12, duration: 0.5, stagger: 0.06, ease: 'power2.out' })
    }, element)
    return () => context.revert()
  }, [project])

  if (!project) return <NotFound />

  return (
    <>
      <SEO
        title={`${project.title} | Marketing Portfolio`}
        description={project.shortDescription || 'Demo marketing portfolio case study.'}
      />
      <Navbar />
      <main ref={rootRef} id="main-content">
        <CaseStudyHeader project={project} />
        {project.thumbnail && (
          <div className="bg-primary pb-10">
            <Container>
              <img
                data-case-reveal
                src={project.thumbnail}
                alt={project.thumbnailAlt || ''}
                width="960"
                height="600"
                className="aspect-[16/10] w-full rounded-md border border-white/10 object-cover"
              />
            </Container>
          </div>
        )}

        <div className="bg-ivory py-12 sm:py-16">
          <Container>
            <div className="mx-auto max-w-4xl space-y-10">
              {project.overview && (
                <CaseStudySection number="01" heading="Project Overview" paragraphs={[project.overview]} />
              )}
              {project.objectives?.length > 0 && (
                <CaseStudySection number="02" heading="Campaign Objectives" items={project.objectives} />
              )}
              {project.role && (
                <CaseStudySection number="03" heading="Professional Role" paragraphs={[project.role]} />
              )}
              {project.platforms?.length > 0 && (
                <CaseStudySection number="04" heading="Platforms" items={project.platforms} />
              )}
              {project.strategy && (
                <CaseStudySection number="05" heading="Marketing Strategy" paragraphs={[project.strategy]} />
              )}
              {project.execution && (
                <CaseStudySection number="06" heading="Campaign Execution" paragraphs={[project.execution]} />
              )}
              <CaseStudySection number="07" heading="Verified Results">
                <CampaignMetrics metrics={project.metrics} />
              </CaseStudySection>
              {project.screenshots?.length > 0 && (
                <CaseStudySection number="08" heading="Project Gallery">
                  <ProjectGallery screenshots={project.screenshots} />
                </CaseStudySection>
              )}
              {project.learnings?.length > 0 && (
                <CaseStudySection number="09" heading="Key Learnings" items={project.learnings} />
              )}
            </div>
          </Container>
        </div>
        <RelatedProjects current={project} />
      </main>
      <Footer />
    </>
  )
}

export default ProjectDetails
