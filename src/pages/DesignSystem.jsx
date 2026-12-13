import {
  ArrowDownRight,
  ArrowRight,
  ChartNoAxesCombined,
  FlaskConical,
  Mail,
  Megaphone,
  Search,
  Target,
  Users,
} from 'lucide-react'
import Badge from '../components/ui/Badge.jsx'
import Button from '../components/ui/Button.jsx'
import Card from '../components/ui/Card.jsx'
import Container from '../components/ui/Container.jsx'
import Monogram from '../components/ui/Monogram.jsx'
import PremiumIcon from '../components/ui/PremiumIcon.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import useReducedMotion from '../hooks/useReducedMotion.js'

const palette = [
  { name: 'Wine Red', hex: '#722F37', color: '#722F37', usage: 'Primary brand color' },
  { name: 'Ivory', hex: '#F5F0E6', color: '#F5F0E6', usage: 'Primary light surface' },
  { name: 'Black', hex: '#191716', color: '#191716', usage: 'Primary dark surface' },
  { name: 'Deep Wine', hex: '#42191F', color: '#42191F', usage: 'Atmospheric dark surface' },
  { name: 'Rose Wine', hex: '#A94D59', color: '#A94D59', usage: 'Accessible hover accent' },
  { name: 'Soft Rose', hex: '#D99AA3', color: '#D99AA3', usage: 'Dark-surface highlight' },
  { name: 'Deep Black', hex: '#100E0E', color: '#100E0E', usage: 'Cinematic foundation' },
  { name: 'Charcoal', hex: '#292423', color: '#292423', usage: 'Elevated dark panels and light text' },
  { name: 'Muted Ivory', hex: '#C9BFB3', color: '#C9BFB3', usage: 'Secondary dark-surface text' },
  { name: 'Soft Ivory', hex: '#FFFBF4', color: '#FFFBF4', usage: 'Light surface' },
  { name: 'Warm Border', hex: '#DED4C7', color: '#DED4C7', usage: 'Editorial dividers' },
]

function ColorSwatch({ name, hex, color, usage }) {
  return (
    <article className="overflow-hidden rounded-xl border border-primary/10 bg-white">
      <div className="h-20 border-b border-primary/10" style={{ backgroundColor: color }} />
      <div className="p-3.5">
        <p className="font-heading text-sm font-bold text-primary">{name}</p>
        <p className="mt-1 font-mono text-[0.68rem] text-body-dark">{hex}</p>
        <p className="mt-2 text-xs leading-5 text-body-dark">{usage}</p>
      </div>
    </article>
  )
}

function PreviewSection({ number, eyebrow, title, description, children, theme = 'light', id }) {
  const dark = theme === 'dark'
  return (
    <section
      id={id}
      className={`py-16 sm:py-20 ${dark ? 'bg-primary text-ivory' : 'bg-surface-light text-primary'}`}
    >
      <Container>
        <SectionHeading
          number={number}
          eyebrow={eyebrow}
          title={title}
          description={description}
          theme={dark ? 'dark' : 'light'}
        />
        <div className="mt-10 sm:mt-12">{children}</div>
      </Container>
    </section>
  )
}

function DesignSystem() {
  const reducedMotion = useReducedMotion()

  return (
    <main id="main-content" className="min-h-screen bg-surface-light">
      <section className="relative isolate overflow-hidden bg-deep py-20 text-ivory sm:py-28 lg:py-32">
        <div className="premium-texture absolute inset-0 opacity-30" aria-hidden="true" />
        <div className="absolute -right-36 top-0 -z-10 size-[34rem] rounded-full bg-secondary/10 blur-[100px]" aria-hidden="true" />
        <Container>
          <div className="relative max-w-5xl">
            <Badge variant="technical" className="premium-badge--on-dark mb-7">PHASE 6B.1 / DEVELOPMENT PREVIEW ONLY</Badge>
            <p className="type-mono-label mb-5 text-luminous">Cinematic luxury × digital intelligence</p>
            <h1 className="type-display-xl max-w-5xl font-heading font-bold text-ivory">
              A system for <span className="text-luminous">signal</span>, not noise.
            </h1>
            <p className="type-body-large mt-7 max-w-2xl text-muted">
              An editorial visual language for a digital marketing portfolio: precise typography,
              cinematic depth, and a quiet Wine Red signature.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href="#components" trailingIcon={<ArrowDownRight size={17} aria-hidden="true" />}>
                Explore the system
              </Button>
              <Button href="#foundations" variant="outline" className="button--on-dark">
                View foundations
              </Button>
            </div>
            <div className="mt-14 flex items-center gap-4 border-t border-white/10 pt-5">
              <Monogram initials="DM" name="Demo Marketer" size="lg" />
              <div>
                <p className="font-heading text-sm font-bold text-ivory">Identity remains data-led</p>
                <p className="mt-1 text-xs text-muted">Temporary demo mark · adapts to approved profile initials</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <PreviewSection
        id="foundations"
        number="01"
        eyebrow="Foundation / Color"
        title="A deliberate palette."
        description="Dark, light, and accent colors each have a defined role. Wine Red and Soft Rose guide wayfinding, emphasis, and interaction."
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {palette.map((color) => <ColorSwatch key={color.name} {...color} />)}
        </div>
      </PreviewSection>

      <PreviewSection
        number="02"
        eyebrow="Surface / Material"
        title="Depth, with restraint."
        description="Editorial warmth and dark cinematic surfaces share the same fine borders, considered spacing, and low-noise lighting."
        theme="dark"
      >
        <div className="grid gap-5 lg:grid-cols-[1.25fr_0.75fr]">
          <Card variant="cinematic" className="min-h-64 p-7 sm:p-9">
            <Badge variant="technical" className="premium-badge--on-dark mb-6">01 / CINEMATIC SURFACE</Badge>
            <h3 className="type-editorial-h3 max-w-md font-heading font-bold">Quiet contrast makes the message memorable.</h3>
            <p className="mt-4 max-w-lg text-sm leading-7 text-muted">
              Black, a subtle radial wine light, and just enough elevation to separate content.
            </p>
            <div className="decorative-rule mt-8 max-w-48 text-luminous" />
          </Card>
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-surface-dark to-deep p-6">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_100%_0%,rgb(217_154_163/12%),transparent_55%)]" aria-hidden="true" />
            <div className="premium-glass relative rounded-xl p-5">
              <Badge variant="technical" className="premium-badge--on-dark mb-4">SELECTIVE GLASS</Badge>
              <p className="font-heading text-lg font-bold text-ivory">A translucent layer</p>
              <p className="mt-2 text-sm leading-6 text-muted">Reserved for navigation and focused overlays, with an opaque fallback.</p>
            </div>
            <div className="relative mt-8 h-px bg-gradient-to-r from-luminous/70 to-transparent" />
            <p className="relative mt-4 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted">Background / edge / highlight</p>
          </div>
        </div>
      </PreviewSection>

      <PreviewSection
        number="03"
        eyebrow="Type / Hierarchy"
        title="Editorial scale. Human rhythm."
        description="Locally bundled Manrope and Inter create a clear contrast between display statements and readable interface copy."
      >
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-7">
            <div>
              <p className="type-mono-label mb-2 text-accent-dark">DISPLAY XL / MANROPE</p>
              <p className="type-display font-heading font-bold">Think in signals.</p>
            </div>
            <div>
              <p className="type-mono-label mb-2 text-accent-dark">H1 / H2 / DISPLAY</p>
              <p className="type-editorial-h2 max-w-2xl font-heading font-bold">Strategy, measured in clarity.</p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <p className="type-mono-label mb-2 text-accent-dark">H3 / MANROPE</p>
                <p className="type-editorial-h3 font-heading font-bold">Precision in every detail.</p>
              </div>
              <div>
                <p className="type-mono-label mb-2 text-accent-dark">H4 / MANROPE</p>
                <p className="type-editorial-h4 font-heading font-bold">A more considered interface.</p>
              </div>
            </div>
          </div>
          <div className="border-l border-border-light pl-6 sm:pl-8">
            <p className="type-mono-label mb-3 text-accent-dark">BODY / INTER</p>
            <p className="type-body-large text-body-dark">
              Good marketing pairs rigorous analysis with a strong creative point of view. Body
              copy remains calm, legible, and comfortably spaced.
            </p>
            <p className="mt-7 text-sm leading-6 text-body-dark">Interface and supporting copy at 14–16px</p>
            <p className="mt-4 font-mono text-xs leading-5 text-accent-dark">MONO / 11px / SECTION 04 — DATA SIGNAL</p>
          </div>
        </div>
      </PreviewSection>

      <PreviewSection
        id="components"
        number="04"
        eyebrow="UI / Interaction"
        title="Components with intention."
        description="A compact library of accessible actions, icon treatments, editorial headings, and flexible surfaces."
        theme="dark"
      >
        <div className="grid gap-10">
          <div>
            <p className="type-mono-label mb-4 text-luminous">BUTTONS / ALL VARIANTS + STATES</p>
            <div className="flex flex-wrap items-center gap-3">
              <Button>Primary action <ArrowRight size={16} aria-hidden="true" /></Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline" className="button--on-dark">Outline</Button>
              <Button variant="ghost" className="button--on-dark">Ghost</Button>
              <Button variant="text" trailingIcon={<ArrowRight size={16} aria-hidden="true" />} className="button--on-dark">Text link</Button>
              <Button disabled>Unavailable</Button>
              <Button loading>Loading</Button>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <Button size="sm">Compact</Button>
              <Button size="md">Standard</Button>
              <Button size="lg">Emphasis</Button>
              <Button leadingIcon={<Mail size={16} aria-hidden="true" />}>Contact action</Button>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
            <div>
              <p className="type-mono-label mb-4 text-luminous">ICON LANGUAGE / LUCIDE BASE + DETAIL</p>
              <div className="flex flex-wrap gap-4">
                <PremiumIcon icon={Target} tone="dark" />
                <PremiumIcon icon={Megaphone} tone="dark" />
                <PremiumIcon icon={Search} tone="dark" />
                <PremiumIcon icon={Users} tone="dark" />
                <PremiumIcon icon={ChartNoAxesCombined} tone="dark" />
                <PremiumIcon icon={FlaskConical} tone="dark" />
              </div>
              <p className="mt-4 max-w-md text-sm leading-6 text-muted">Consistent stroke weight, restrained framing, and a small geometric accent. Decorative marks are hidden from assistive technology.</p>
            </div>
            <div>
              <p className="type-mono-label mb-4 text-luminous">BADGES / STATUS + METADATA</p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="neutral">Neutral label</Badge>
                <Badge variant="teal">Accent label</Badge>
                <Badge variant="outline" className="border-luminous/50 text-luminous">Outlined</Badge>
                <Badge variant="technical" className="premium-badge--on-dark">META / CAMPAIGN</Badge>
                <Badge variant="category" className="premium-badge--on-dark">Category</Badge>
              </div>
            </div>
          </div>

          <div>
            <p className="type-mono-label mb-4 text-luminous">CARDS / SURFACE VARIANTS</p>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <Card variant="cinematic" className="min-h-40">
                <Badge variant="technical" className="premium-badge--on-dark">CINEMATIC</Badge>
                <h3 className="mt-5 font-heading text-lg font-bold">Low-lit depth</h3>
                <p className="mt-2 text-sm text-muted">For dark editorial content.</p>
              </Card>
              <Card variant="editorial" className="min-h-40">
                <Badge variant="outline">EDITORIAL</Badge>
                <h3 className="mt-5 font-heading text-lg font-bold">Warm paper</h3>
                <p className="mt-2 text-sm text-body-dark">For quiet light surfaces.</p>
              </Card>
              <Card variant="glass" className="min-h-40">
                <Badge variant="technical" className="premium-badge--on-dark">GLASS</Badge>
                <h3 className="mt-5 font-heading text-lg font-bold">Selective blur</h3>
                <p className="mt-2 text-sm text-muted">For overlays, not every card.</p>
              </Card>
              <Card variant="spotlight" className="min-h-40">
                <Badge variant="technical" className="premium-badge--on-dark">SPOTLIGHT</Badge>
                <h3 className="mt-5 font-heading text-lg font-bold">A guided highlight</h3>
                <p className="mt-2 text-sm text-muted">Pointer-aware, reduced-motion safe.</p>
              </Card>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <p className="type-mono-label mb-5 text-luminous">SECTION HEADING / SPLIT EDITORIAL</p>
              <SectionHeading
                number="02"
                eyebrow="Expertise / Focus"
                title="Areas of digital expertise."
                accentWords={['digital']}
                description="Split composition balances a strong title with supporting context."
                theme="dark"
                layout="split"
              />
            </div>
            <div>
              <p className="type-mono-label mb-5 text-luminous">PROFILE MARK / DATA-DRIVEN</p>
              <div className="flex items-center gap-4">
                <Monogram initials="DM" name="Demo Marketer" size="lg" />
                <Monogram initials="" name="Kartik Malusare" size="lg" />
                <div>
                  <p className="font-heading font-bold text-ivory">No final logo assumed.</p>
                  <p className="mt-1 text-sm text-muted">The mark adapts from approved profile data.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-6 border-t border-white/10 pt-8 md:grid-cols-2">
            <div>
              <p className="type-mono-label mb-4 text-luminous">FOCUS + DISABLED</p>
              <Button variant="outline" className="button--on-dark focus-visible:ring-luminous">
                Keyboard focus sample
              </Button>
              <Button disabled className="ml-3">Disabled sample</Button>
            </div>
            <div>
              <p className="type-mono-label mb-4 text-luminous">MOTION / REDUCED-MOTION RESPECTED</p>
              <div className="flex items-center gap-4">
                <span className={`motion-sample ${reducedMotion ? 'motion-sample--reduced' : ''}`} aria-hidden="true" />
                <p className="text-sm leading-6 text-muted">
                  {reducedMotion ? 'Reduced motion is active; decorative motion is static.' : 'Short transitions use power3/power4 easing and transform/opacity.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </PreviewSection>

      <footer className="bg-deep py-8 text-muted">
        <Container>
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
            <p className="font-mono text-[0.65rem] uppercase tracking-[0.15em]">Design system / Preview only</p>
            <p className="text-xs">Phase 6B.1 · Development route</p>
          </div>
        </Container>
      </footer>
    </main>
  )
}

export default DesignSystem
