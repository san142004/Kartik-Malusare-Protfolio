import Reveal from './Reveal.jsx'

function StaggerReveal({ as = 'div', children, className = '', ...props }) {
  return (
    <Reveal as={as} className={className} stagger selector="[data-reveal-item]" {...props}>
      {children}
    </Reveal>
  )
}

export default StaggerReveal
