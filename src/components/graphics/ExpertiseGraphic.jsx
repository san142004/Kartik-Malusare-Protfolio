const artwork = new Map([
  ['performance', (
    <>
      <path d="M14 80h210M14 61h210M14 42h210M14 23h210" className="expertise-art__grid" />
      {[19, 29, 37, 31, 47, 55, 67].map((height, index) => (
        <rect key={index} x={24 + index * 27} y={80 - height} width="15" height={height} rx="2"
          fill="currentColor" fillOpacity={0.28 + index * 0.1} stroke="none" data-art-ink="" />
      ))}
      <path d="m24 57 29-12 25-6 27 5 28-12 27-8 26-12 30-5" pathLength="1" data-art-trace="" />
    </>
  )],
  ['network', (
    <>
      <path d="m38 68 32-42 47 22 38-32 43 56-81-24-79 20 50 12 29-32 38-32 7 67 36-11"
        pathLength="1" data-art-trace="" />
      {[[38, 68], [70, 26], [117, 48], [155, 16], [198, 72], [88, 80], [162, 83]].map(([x, y], index) => (
        <circle key={x} cx={x} cy={y} r={index === 2 ? 8 : 4} className="expertise-art__node" data-art-ink="" />
      ))}
    </>
  )],
  ['search', (
    <>
      <path d="M32 26h40m-28 14h30M30 65h47m93-34h39m-30 13h22m-34 27h48" className="expertise-art__grid" />
      <circle cx="120" cy="42" r="29" className="expertise-art__grid" strokeDasharray="3 5" />
      <circle cx="120" cy="42" r="20" pathLength="1" data-art-trace="" />
      <path d="m135 57 23 23m-49-38h22m-11-11v22" data-art-ink="" />
    </>
  )],
  ['cursor', (
    <>
      <path d="M48 45h139m-70-34v73" className="expertise-art__grid" />
      <circle cx="117" cy="45" r="32" pathLength="1" data-art-trace="" />
      <circle cx="117" cy="45" r="18" className="expertise-art__grid" />
      <path d="m117 45 42 18-17 4-4 15z" className="expertise-art__node" data-art-ink="" />
    </>
  )],
  ['segments', (
    <>
      <rect x="22" y="14" width="93" height="65" rx="14" className="expertise-art__grid" strokeDasharray="3 5" />
      <rect x="126" y="14" width="93" height="65" rx="14" className="expertise-art__grid" strokeDasharray="3 5" />
      <path d="m44 40 25 18 23-22m-23 22h98m-20-22 20 22 29-14" pathLength="1" data-art-trace="" />
      {[[44, 40], [69, 58], [92, 36], [147, 36], [167, 58], [196, 44]].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="4" className="expertise-art__node" data-art-ink="" />
      ))}
    </>
  )],
  ['analytics', (
    <>
      <path d="M15 20v59h214M15 60h214M15 40h214M54 20v59m44-59v59m44-59v59m44-59v59" className="expertise-art__grid" />
      <path d="M15 68q20 4 30-11t27-6 30-7 34-4 28-16 31 5 34-16" pathLength="1" data-art-trace="" />
      <circle cx="214" cy="13" r="4" className="expertise-art__node" data-art-ink="" />
    </>
  )],
  ['comparison', (
    <>
      <path d="M120 10v73" className="expertise-art__grid" strokeDasharray="3 5" />
      <rect x="36" y="17" width="65" height="60" rx="4" fill="currentColor" fillOpacity=".12" data-art-ink="" />
      <rect x="139" y="17" width="65" height="60" rx="4" data-art-ink="" />
      <path d="M48 33h25M48 44h41M48 60h17m103-26h23m-23 12h23m-40 16h40" pathLength="1" data-art-trace="" />
      <rect x="151" y="31" width="10" height="18" className="expertise-art__node" data-art-ink="" />
    </>
  )],
  ['radar', (
    <>
      <circle cx="120" cy="46" r="35" className="expertise-art__grid" />
      <circle cx="120" cy="46" r="25" className="expertise-art__grid" />
      <circle cx="120" cy="46" r="13" pathLength="1" data-art-trace="" />
      <path d="M73 46h94m-47-40v80m0-40 27-25" pathLength="1" data-art-trace="" />
      <circle cx="147" cy="21" r="4" className="expertise-art__node" data-art-ink="" />
    </>
  )],
])

function ExpertiseGraphic({ graphic }) {
  return (
    <svg className="expertise-art" viewBox="0 0 240 92" fill="none" stroke="currentColor"
      strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {artwork.get(graphic) ?? <path d="M120 14l44 32-44 32-44-32zM90 46h60m-30-19v38" pathLength="1" data-art-trace="" />}
    </svg>
  )
}

export default ExpertiseGraphic
