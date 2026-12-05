import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { wedding } from '../config/wedding.js'
import { asset } from '../assets.js'
import Card, { Heading } from './Card.jsx'
import { Corners } from './Art.jsx'
import { Arrow, Back, Close } from './Icons.jsx'

const categories = ['All', ...new Set(wedding.gallery.map((p) => p.category))]

function Lightbox({ photos, index, setIndex }) {
  const closeBtn = useRef(null)
  const box = useRef(null)
  const touch = useRef(null)
  const step = (d) => setIndex((i) => (i + d + photos.length) % photos.length)

  useEffect(() => {
    const opener = document.activeElement
    closeBtn.current.focus()
    document.body.style.overflow = 'hidden'
    const key = (e) => {
      if (e.key === 'Escape') setIndex(null)
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
      if (e.key === 'Tab') { // keep focus inside the viewer
        const b = [...box.current.querySelectorAll('button')]
        const next = (b.indexOf(document.activeElement) + (e.shiftKey ? -1 : 1) + b.length) % b.length
        e.preventDefault(); b[next].focus()
      }
    }
    addEventListener('keydown', key)
    return () => { removeEventListener('keydown', key); document.body.style.overflow = ''; opener?.focus?.() }
  }, [])

  const p = photos[index]
  return (
    <div ref={box} className="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer"
      onClick={(e) => e.target === e.currentTarget && setIndex(null)}
      onTouchStart={(e) => { touch.current = e.touches[0].clientX }}
      onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - touch.current; if (Math.abs(d) > 50) step(d < 0 ? 1 : -1) }}>
      <button ref={closeBtn} type="button" className="lb-btn lb-close" onClick={() => setIndex(null)} aria-label="Close"><Close /></button>
      <button type="button" className="lb-btn lb-prev" onClick={() => step(-1)} aria-label="Previous photo"><Back /></button>
      <figure>
        <img key={p.src} src={asset(p.src)} alt={p.alt} />
        <figcaption>{p.category} · {index + 1} of {photos.length}</figcaption>
      </figure>
      <button type="button" className="lb-btn lb-next" onClick={() => step(1)} aria-label="Next photo"><Arrow /></button>
    </div>
  )
}

export default function Gallery() {
  const [filter, setFilter] = useState('All')
  const [index, setIndex] = useState(null)
  const photos = wedding.gallery.filter((p) => filter === 'All' || p.category === filter)
  return (
    <Card id="gallery" art={<Corners />}>
      <Heading eyebrow="यादों के पल" title="Our Gallery" />
      <div className="mb-4 flex flex-wrap justify-center gap-2">
        {categories.map((c) => (
          <button key={c} type="button" className="chip" aria-pressed={filter === c} onClick={() => setFilter(c)}>{c}</button>
        ))}
      </div>
      <div key={filter} className="masonry">
        {photos.map((p, i) => (
          <button key={p.src} type="button" className="photo" style={{ animationDelay: `${i * 80}ms` }} onClick={() => setIndex(i)}>
            <img src={asset(p.src)} alt={p.alt} loading="lazy" />
            <span>{p.category}</span>
          </button>
        ))}
      </div>
      {index !== null && createPortal(<Lightbox photos={photos} index={index} setIndex={setIndex} />, document.body)}
    </Card>
  )
}
