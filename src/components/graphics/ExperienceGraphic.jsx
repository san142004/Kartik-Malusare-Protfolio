const graphics = new Map([
  ['optimization', <>
    <circle cx="86" cy="42" r="37" strokeDasharray="2 5" />
    <circle cx="86" cy="42" r="27" />
    <circle cx="86" cy="42" r="15" />
    <path d="M35 42h102M86 3v78M86 42l26-24 23 8h25" />
    <circle cx="112" cy="18" r="3" fill="currentColor" />
    <circle cx="86" cy="42" r="4" fill="currentColor" />
  </>],
  ['strategy', <>
    <path d="M19 59h22l20-19h25l21-20h34M61 40l20 21h51" />
    <rect x="111" y="50" width="38" height="22" rx="2" />
    <rect x="113" y="10" width="32" height="20" rx="2" />
    <rect x="19" y="50" width="18" height="18" transform="rotate(45 28 59)" />
    <circle cx="61" cy="40" r="4" fill="currentColor" />
  </>],
  ['research', <>
    <path d="M24 19h33l24 24h45m-69-24 15 45h38l17-21 22 22" />
    <circle cx="126" cy="43" r="18" strokeDasharray="3 3" />
    <circle cx="57" cy="19" r="6" />
    <circle cx="72" cy="64" r="5" />
    <circle cx="24" cy="19" r="4" fill="currentColor" />
    <circle cx="126" cy="43" r="4" fill="currentColor" />
    <circle cx="149" cy="65" r="3" fill="currentColor" />
  </>],
])

export default function ExperienceGraphic({ name }) {
  return (
    <svg className="journey-art" viewBox="0 0 172 84" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.05">
      {graphics.get(name) ?? <path d="M17 42h46l22-22 22 22-22 22-22-22h92" />}
    </svg>
  )
}
