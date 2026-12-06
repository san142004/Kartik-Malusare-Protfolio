import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import {
  Target,
  Megaphone,
  Search,
  MousePointerClick,
  Users,
  ChartNoAxesCombined,
  FlaskConical,
  ChartLine,
} from 'lucide-react'
import Container from '../ui/Container.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import { expertise } from '../../data/expertise.js'


const iconMap = {
  target: Target,
  megaphone: Megaphone,
  search: Search,
  mousePointer: MousePointerClick,
  users: Users,
  chart: ChartNoAxesCombined,
  flask: FlaskConical,
  lineChart: ChartLine,
}

function Expertise() {
  const rootRef = useRef(null)

  useLayoutEffect(() => {
    const element = rootRef.current
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const context = gsap.context(() => {
      gsap.from('[data-expertise-reveal]', {
        opacity: 0,
        y: 14,
        duration: 0.5,
        stagger: 0.05,
        ease: 'power2.out',
        scrollTrigger: { trigger: element, start: 'top 78%', once: true },
      })
    }, element)

    return () => context.revert()
  }, [])

  if (!expertise.length) return null

  return (
    <section
      ref={rootRef}
      id="expertise"
      className="scroll-mt-20 bg-ivory py-16 text-primary sm:py-20 lg:py-24"
      aria-labelledby="expertise-heading"
    >
      <Container>
        <div data-expertise-reveal>
          <SectionHeading
            id="expertise-heading"
            eyebrow="02 / CORE EXPERTISE"
            title="Areas of Expertise"
            description="A combination of strategic thinking, paid media expertise, and analytical skills."
          />
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {expertise.map((item) => {
            const Icon = iconMap[item.icon] || Target
            return (
              <article
                key={item.id}
                data-expertise-reveal
                className="min-h-52 rounded-md border border-border-light bg-surface-light p-5 transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-1 hover:border-accent-dark/60 hover:shadow-subtle sm:p-6"
              >
                <Icon size={24} className="text-accent-dark" aria-hidden="true" />
                <h3 className="mt-5 font-heading text-lg font-bold text-primary">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-body-dark">{item.description}</p>
                {item.isDemo && <span className="sr-only">Demo expertise category</span>}
              </article>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

export default Expertise
