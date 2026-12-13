import { useLayoutEffect, useRef, useState } from 'react'
import { Activity, Focus, MousePointer2, RadioTower } from 'lucide-react'
import { gsap } from '../../utils/gsap.js'
import useReducedMotion from '../../hooks/useReducedMotion.js'
import { publicAssetUrl } from '../../utils/urls.js'

const integer = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 })
const decimal = new Intl.NumberFormat('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

function format(metric, progress = 1) {
  const formatter = metric.decimals === 2 ? decimal : integer
  return (metric.prefix ?? '') + formatter.format(metric.value * progress)
}

function Comparison({ results }) {
  const impressions = results.find((metric) => metric.id === 'impressions')
  const reach = results.find((metric) => metric.id === 'reach')
  return (
    <div className="comparison" aria-hidden="true">
      {[reach, impressions].map((item) => (
        <div key={item.id}>
          <span>{item.label}</span><strong>{format(item)}</strong>
          <div><i data-bar style={{ '--bar-size': 100 * item.value / impressions.value + '%' }} /></div>
        </div>
      ))}
    </div>
  )
}

export default function PerformancePanel({ project, preview = false }) {
  const root = useRef(null)
  const [selected, setSelected] = useState(0)
  const reduced = useReducedMotion()
  const results = project.reportedResults
  useLayoutEffect(() => {
    if (reduced || !results) return undefined
    const context = gsap.context((scope) => {
      const nodes = scope.selector('[data-count]')
      const progress = { value: 0 }
      const timeline = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: 'top 94%', toggleActions: 'play none none reverse' },
      })
      timeline.from(scope.selector('[data-bar]'), {
        ...(preview ? { scaleX: 0 } : { scaleY: 0 }),
        duration: 1, stagger: 0.1, ease: 'power3.out',
      })
      for (const [index, node] of nodes.entries()) node.textContent = format(results[index], 0)
      if (nodes.length) timeline.to(progress, {
        value: 1, duration: 1.15, ease: 'power2.out',
        onUpdate: () => nodes.forEach((node, index) => {
          const value = format(results[index], progress.value)
          if (node.textContent !== value) node.textContent = value
        }),
      }, 0)
      return () => nodes.forEach((node, index) => { node.textContent = format(results[index]) })
    }, root)
    return () => context.revert()
  }, [preview, reduced, results])

  if (!results) return null
  if (preview) return (
    <div ref={root} className="flight-panel" aria-hidden="true">
      <div className="flight-glass">
        <div className="flight-head"><Activity size={19} /> Campaign overview <span>{project.date}</span></div>
        <div className="flight-readout">
          <div><span>{results[0].label}</span><strong>{format(results[0])}</strong></div>
          <div className="radar"><i /><i /><i /><Focus /></div>
        </div>
        <Comparison results={results} />
        <div className="flight-price"><MousePointer2 size={20} /><span>{results[1].label}</span><b>{format(results[1])}</b></div>
      </div>
      <div className="satellite satellite-meta"><img src={publicAssetUrl('/images/tools/meta.svg')} alt="" />Meta Ads</div>
      <div className="satellite satellite-google"><img src={publicAssetUrl('/images/tools/google-ads.svg')} alt="" />Google Ads</div>
    </div>
  )

  return (
    <div ref={root} className="results-panel" role="group" aria-label={project.title + ' reported results'}>
      <div className="flight-head"><RadioTower size={18} aria-hidden="true" /> Reported results <span>{project.platforms?.join(', ')}</span></div>
      <div className="metric-grid">
        {results.map((metric, index) => (
          <button key={metric.id} type="button" aria-pressed={selected === index}
            onClick={() => setSelected(index)}>
            <span>{metric.label} <span className="sr-only">{format(metric)}</span></span>
            <strong data-count aria-hidden="true">{format(metric)}</strong>
          </button>
        ))}
      </div>
      <p aria-live="polite">{results[selected].detail}</p>
      <Comparison results={results} />
    </div>
  )
}
