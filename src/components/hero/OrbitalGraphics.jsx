function OrbitalGraphics() {
  return (
    <svg className="hero-orbit" viewBox="0 0 520 520" fill="none" aria-hidden="true" data-hero-orbit>
      <g stroke="currentColor">
        <circle cx="260" cy="260" r="204" opacity=".16" />
        <circle cx="260" cy="260" r="228" opacity=".18" strokeDasharray="2 8" />
        <ellipse cx="260" cy="260" rx="245" ry="122" transform="rotate(-28 260 260)" opacity=".42" />
        <ellipse cx="260" cy="260" rx="238" ry="90" transform="rotate(31 260 260)" opacity=".23" />
        <path d="M260 15v23m0 444v23M15 260h23m444 0h23M89 101h18m-9-9v18m318 284h18m-9-9v18" opacity=".48" />
        <path d="M78 366h53l24-24m228-162h31l34-34h28" opacity=".4" />
        <circle cx="78" cy="366" r="7" opacity=".4" />
        <circle cx="448" cy="146" r="7" opacity=".4" />
      </g>
      <g fill="currentColor">
        <circle cx="78" cy="366" r="2.5" />
        <circle cx="448" cy="146" r="2.5" />
        <circle cx="476" cy="146" r="1.5" opacity=".6" />
        <circle cx="260" cy="32" r="2" opacity=".6" />
      </g>
    </svg>
  )
}

export default OrbitalGraphics
