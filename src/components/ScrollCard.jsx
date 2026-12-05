import { useState } from 'react'
import { wedding } from '../config/wedding.js'
import Card from './Card.jsx'
import Shower from './Shower.jsx'
import { BananaLeaves, Monogram } from './Art.jsx'

const stamp = (d) => d.toISOString().replace(/[-:]|\.\d{3}/g, '')
const start = new Date(wedding.dateTime)
const calendar = 'https://calendar.google.com/calendar/render?' + new URLSearchParams({
  action: 'TEMPLATE',
  text: `Wedding of ${wedding.groom} & ${wedding.bride}`,
  dates: `${stamp(start)}/${stamp(new Date(start.getTime() + 4 * 36e5))}`,
  location: `${wedding.venue.name}, ${wedding.venue.address}`,
})

export default function ScrollCard() {
  const [open, setOpen] = useState(false)
  const [burst, setBurst] = useState(0)
  const unroll = () => { setOpen(true); setBurst((b) => b + 1) }
  return (
    <Card id="invitation" art={<BananaLeaves />}>
      <div className={`scroll ${open ? 'open' : ''}`}>
        <div className="rod" />
        <div className="sheet" inert={!open}>
          <div className="sheet-in">
            <div className="sheet-body">
              <Monogram a={wedding.groom} b={wedding.bride} />
              <h2 lang="hi" className="hindi-title">शुभ विवाह समारोह</h2>
              <p className="name">{wedding.groom}</p>
              <p className="amp">&amp;</p>
              <p className="name">{wedding.bride}</p>
              <a className="date" href={calendar} target="_blank" rel="noopener noreferrer">{wedding.dateLabel}<small>Add to Google Calendar</small></a>
              <p>{wedding.time} · {wedding.venue.name}</p>
            </div>
          </div>
        </div>
        <div className="rod" />
        {!open && (
          <button type="button" className="seal" onClick={unroll} aria-label="Open the invitation scroll">
            <Monogram a={wedding.groom} b={wedding.bride} />
          </button>
        )}
      </div>
      {!open && <button type="button" className="hint" onClick={unroll}>Tap the scroll to open</button>}
      {burst > 0 && <Shower key={burst} />}
    </Card>
  )
}
