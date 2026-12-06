import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { Wrench } from 'lucide-react'
import Container from '../ui/Container.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import { tools } from '../../data/tools.js'


function ToolCard({ tool }) {
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <article className="flex min-h-36 flex-col items-center justify-center rounded-md border border-border-light bg-white p-4 text-center transition-[transform,border-color] duration-200 hover:-translate-y-1 hover:border-accent-dark/50">
      {tool.logoPath && !imageFailed ? (
        <img
          src={tool.logoPath}
          alt=""
          width="96"
          height="96"
          loading="lazy"
          onError={() => setImageFailed(true)}
          className="h-12 w-20 object-contain"
        />
      ) : (
        <Wrench size={28} className="text-accent-dark" aria-hidden="true" />
      )}
      <h3 className="mt-4 text-sm font-bold text-primary">{tool.name}</h3>
      {tool.category && <p className="mt-1 text-xs text-body-dark">{tool.category}</p>}
      {tool.isDemo && <span className="sr-only">Demo tool placeholder</span>}
    </article>
  )
}

function Tools() {
  const rootRef = useRef(null)

  useLayoutEffect(() => {
    const element = rootRef.current
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const context = gsap.context(() => {
      gsap.from('[data-tool-reveal]', {
        opacity: 0,
        y: 10,
        duration: 0.45,
        stagger: 0.035,
        ease: 'power2.out',
        scrollTrigger: { trigger: element, start: 'top 80%', once: true },
      })
    }, element)

    return () => context.revert()
  }, [])

  if (!tools.length) return null

  return (
    <section
      ref={rootRef}
      id="tools"
      className="scroll-mt-20 bg-surface-light py-16 text-primary sm:py-20 lg:py-24"
      aria-labelledby="tools-heading"
    >
      <Container>
        <div data-tool-reveal>
          <SectionHeading
            id="tools-heading"
            eyebrow="03 / TOOLS & PLATFORMS"
            title="My Digital Toolkit"
            description="Platforms and tools for campaign management, analytics, and creative execution."
          />
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-4">
          {tools.map((tool) => (
            <div key={tool.id} data-tool-reveal>
              <ToolCard tool={tool} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

export { ToolCard }
export default Tools
