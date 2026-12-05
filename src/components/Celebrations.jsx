import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { wedding } from '../config/wedding.js'
import Card, { Heading } from './Card.jsx'
import Shower from './Shower.jsx'
import { Corners, EventArt } from './Art.jsx'
import { Arrow, Back, Close } from './Icons.jsx'

function Popup({ event, onClose }) {
  const close = useRef(null)
  useEffect(() => {
    const opener = document.activeElement
    close.current.focus()
    document.body.style.overflow = 'hidden'
    const key = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab') { e.preventDefault(); close.current.focus() }
    }
    addEventListener('keydown', key)
    return () => { removeEventListener('keydown', key); document.body.style.overflow = ''; opener?.focus?.() }
  }, [])
  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-label={event.name} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className={`popup theme-${event.icon}`}>
        <EventArt kind={event.icon} />
        <button ref={close} type="button" className="close" onClick={onClose} aria-label="Close"><Close /></button>
        <div className="popup-text">
          <p className="eyebrow">You are invited to</p>
          <p lang="hi" className="hindi">{event.hindi}</p>
          <h3>{event.name}</h3>
          <div className="orn" aria-hidden="true">❖</div>
          <p className="when">{event.date}</p>
          <p className="when">{event.time}</p>
          <p>{event.venue}</p>
        </div>
      </div>
      <Shower kind={event.icon} />
    </div>
  )
}

export default function Celebrations() {
  const row = useRef(null)
  const [open, setOpen] = useState(null)
  const move = (d) => row.current.scrollBy({ left: d * row.current.firstElementChild.offsetWidth, behavior: 'smooth' })
  return (
    <Card id="events" art={<Corners />}>
      <Heading eyebrow="मंगल कार्यक्रम" title="The Celebrations" />
      <ul ref={row} className="row">
        {wedding.events.map((e) => (
          <li key={e.name}>
            <button type="button" className={`event theme-${e.icon}`} onClick={() => setOpen(e)}>
              <EventArt kind={e.icon} />
              <span className="event-text">
                <span lang="hi" className="hindi">{e.hindi}</span>
                <span className="event-name">{e.name}</span>
                <span>{e.date}</span>
                <span>{e.time}</span>
                <span className="tap">Tap to open</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <div className="arrows">
        <button type="button" onClick={() => move(-1)} aria-label="Previous event"><Back /></button>
        <span>Swipe</span>
        <button type="button" onClick={() => move(1)} aria-label="Next event"><Arrow /></button>
      </div>
      {open && createPortal(<Popup event={open} onClose={() => setOpen(null)} />, document.body)}
    </Card>
  )
}
