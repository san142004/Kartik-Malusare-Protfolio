import { useState } from 'react'
import { publicAssetUrl } from '../../utils/urls.js'
import { profile } from '../../data/profile.js'

export default function ToolOrbit({ items }) {
  const [active, setActive] = useState(null)
  const tools = items.filter((item, index) => item.logoPath && items.findIndex((entry) => entry.logoPath === item.logoPath) === index)
  return (
    <div className="tool-universe" onMouseLeave={() => setActive(null)}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setActive(null) }}>
      <div className="orbit-space">
        <div className="tool-sphere" aria-hidden="true"><i /><i /><i /><b>{profile.initials}</b></div>
        {[tools.slice(0, 4), tools.slice(4)].map((ring, index) => (
          <div className="tool-ring" data-direction={index ? '-' : ''} key={index}>
            {ring.map((tool, i) => (
              <button type="button" key={tool.id} style={{ '--angle': i * 360 / ring.length + (index ? 15 : 45) + 'deg' }}
                aria-label={tool.name + ' — ' + tool.status} aria-pressed={active === tool}
                onMouseEnter={() => setActive(tool)} onFocus={() => setActive(tool)} onClick={() => setActive(tool)}>
                <img loading="lazy" src={publicAssetUrl(tool.logoPath)} alt="" width="32" height="32" />
              </button>
            ))}
          </div>
        ))}
      </div>
      <div className="tool-caption" aria-live="polite">
        {active ? <><strong>{active.name}</strong><span>{active.status}</span><p>{active.purpose}</p></> :
          <><strong>Marketing toolkit</strong><p>Select a platform to explore its purpose and my learning stage.</p></>}
      </div>
    </div>
  )
}
