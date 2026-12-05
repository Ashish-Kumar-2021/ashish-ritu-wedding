import { useEffect, useRef, useState } from 'react'

/* One full-screen portrait card. Its contents rise in when it scrolls into view. */
export default function Card({ id, art, className = '', children }) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return setSeen(true)
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { threshold: .2 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])
  return (
    <section ref={ref} id={id} className={`card ${seen ? 'in' : ''} ${className}`}>
      {art}
      <div className="content">{children}</div>
    </section>
  )
}

export function Heading({ eyebrow, title }) {
  return (
    <header>
      <p lang="hi" className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      <div className="orn" aria-hidden="true">❖</div>
    </header>
  )
}
