import { wedding } from '../config/wedding.js'
import { PREVIEW } from '../assets.js'
import Card, { Heading } from './Card.jsx'
import { Garden } from './Art.jsx'

export default function Venue() {
  const { name, address, mapQuery } = wedding.venue
  const q = encodeURIComponent(mapQuery)
  return (
    <Card id="venue" art={<Garden />} className="above-garden">
      <Heading eyebrow="विवाह स्थल" title={name} />
      <address>{address}</address>
      <p>{wedding.dateLabel} · {wedding.time}</p>
      {!PREVIEW && <iframe className="map" title={`Map to ${name}`} src={`https://www.google.com/maps?q=${q}&output=embed`} loading="lazy" />}
      <a className="pill" href={`https://www.google.com/maps/dir/?api=1&destination=${q}`} target="_blank" rel="noopener noreferrer">Get Directions</a>
      <p className="small">We can’t wait to celebrate with you.</p>
    </Card>
  )
}
