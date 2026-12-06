import { ArrowRight, Mail } from 'lucide-react'
import Container from '../components/ui/Container.jsx'
import Section from '../components/ui/Section.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import Button from '../components/ui/Button.jsx'
import Card from '../components/ui/Card.jsx'
import Badge from '../components/ui/Badge.jsx'
import SocialLinks from '../components/ui/SocialLinks.jsx'

const palette = [
  ['Primary', 'Midnight Navy', '#101C2C', 'bg-primary'],
  ['Secondary', 'Teal', '#16B8A6', 'bg-secondary'],
  ['Ivory', 'Warm Ivory', '#F3EBDD', 'bg-ivory'],
  ['Surface Dark', 'Dark Surface', '#1C2D40', 'bg-surface-dark'],
  ['Surface Light', 'Soft Ivory', '#FBF8F3', 'bg-surface-light'],
]

function PaletteSwatch({ name, label, hex, className }) {
  return (
    <div className="overflow-hidden rounded-md border border-border-light bg-white">
      <div className={`h-24 ${className}`} />
      <div className="p-4">
        <p className="text-sm font-bold text-primary">{name}</p>
        <p className="text-xs text-body-dark">{label} · {hex}</p>
      </div>
    </div>
  )
}

function DesignSystem() {
  return (
    <main id="main-content" className="min-h-screen">
      <Section variant="dark">
        <Container>
          <Badge variant="teal" className="mb-5">Development preview only</Badge>
          <SectionHeading
            eyebrow="Phase 1"
            title="Marketing Portfolio"
            highlight="Design System"
            description="A responsive preview of approved foundations, components, states, and accessibility patterns."
            theme="dark"
          />
        </Container>
      </Section>

      <Section variant="light">
        <Container>
          <SectionHeading eyebrow="Foundation" title="Primary palette" />
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {palette.map((item) => (
              <PaletteSwatch
                key={item[0]}
                name={item[0]}
                label={item[1]}
                hex={item[2]}
                className={item[3]}
              />
            ))}
          </div>
        </Container>
      </Section>

      <Section variant="soft">
        <Container>
          <SectionHeading eyebrow="Typography" title="Responsive hierarchy" />
          <div className="mt-8 space-y-6">
            <p className="font-heading text-5xl font-bold text-primary sm:text-6xl">Display</p>
            <h1 className="font-heading text-4xl font-bold text-primary sm:text-5xl">Heading 1</h1>
            <h2 className="font-heading text-3xl font-bold text-primary sm:text-4xl">Heading 2</h2>
            <h3 className="font-heading text-2xl font-bold text-primary">Heading 3</h3>
            <h4 className="font-heading text-lg font-bold text-primary">Heading 4</h4>
            <p className="max-w-2xl leading-7 text-body-dark">
              Body text uses Inter for clear, readable paragraphs and interface copy.
            </p>
            <p className="text-sm text-body-dark">Small text / metadata</p>
            <p className="text-xs uppercase tracking-[0.18em] text-accent-dark">Caption / eyebrow</p>
          </div>
        </Container>
      </Section>

      <Section variant="light">
        <Container>
          <SectionHeading eyebrow="Components" title="Buttons" description="Semantic links and buttons with restrained premium styles." />
          <div className="mt-8 grid gap-6">
            <div className="flex flex-wrap gap-3">
              <Button variant="primary">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="text" trailingIcon={<ArrowRight size={16} aria-hidden="true" />}>Text</Button>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Button size="sm">Small</Button>
              <Button size="md">Medium</Button>
              <Button size="lg">Large</Button>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button disabled>Disabled</Button>
              <Button loading>Loading</Button>
              <Button href="#palette" trailingIcon={<ArrowRight size={16} aria-hidden="true" />}>Link button</Button>
            </div>
            <Button fullWidth leadingIcon={<Mail size={16} aria-hidden="true" />}>Full width</Button>
          </div>
        </Container>
      </Section>

      <Section variant="dark">
        <Container>
          <SectionHeading eyebrow="Components" title="Cards and badges" theme="dark" />
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <Card variant="dark" hover>
              <Badge variant="teal" className="mb-4">Dark card</Badge>
              <h3 className="font-heading text-xl font-bold">Premium surface</h3>
              <p className="mt-2 text-sm leading-6 text-muted">A restrained card for a dark section.</p>
            </Card>
            <Card variant="light" hover>
              <Badge variant="outline" className="mb-4">Light card</Badge>
              <h3 className="font-heading text-xl font-bold">Warm surface</h3>
              <p className="mt-2 text-sm leading-6 text-body-dark">A reusable light card layout.</p>
            </Card>
            <Card variant="outline" hover>
              <Badge variant="neutral" className="mb-4">Outline card</Badge>
              <h3 className="font-heading text-xl font-bold">Simple treatment</h3>
              <p className="mt-2 text-sm leading-6 text-body-dark">A low-emphasis bordered card.</p>
            </Card>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Badge variant="neutral">Neutral</Badge>
            <Badge variant="teal">Teal</Badge>
            <Badge variant="outline">Outline</Badge>
          </div>
        </Container>
      </Section>

      <Section variant="soft">
        <Container>
          <SectionHeading eyebrow="Components" title="Section heading variants" />
          <div className="mt-8 grid gap-10">
            <SectionHeading eyebrow="Left aligned" title="Left" highlight="Heading" description="Optional supporting description." />
            <SectionHeading align="center" eyebrow="Center aligned" title="Centered" highlight="Heading" description="Centered headings maintain a readable measure." />
          </div>
        </Container>
      </Section>

      <Section variant="light" id="palette">
        <Container>
          <SectionHeading eyebrow="Utilities" title="Social links and containers" />
          <div className="mt-8">
            <SocialLinks
              links={{
                linkedin: 'https://www.linkedin.com/',
                instagram: 'https://www.instagram.com/',
                email: 'mailto:demo@example.com',
              }}
            />
          </div>
          <div className="mt-10 border-l-4 border-secondary pl-5">
            <p className="font-heading text-2xl font-bold text-primary">1280px maximum container</p>
            <p className="mt-2 text-body-dark">Mobile padding becomes 20px, 32px, then 40px at large breakpoints.</p>
          </div>
        </Container>
      </Section>
    </main>
  )
}

export default DesignSystem
