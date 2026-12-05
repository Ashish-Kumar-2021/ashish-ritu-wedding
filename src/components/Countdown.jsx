import { useEffect, useState } from 'react'
import { wedding } from '../config/wedding.js'
import Card, { Heading } from './Card.jsx'
import { Garden } from './Art.jsx'

const target = new Date(wedding.dateTime).getTime()

export default function Countdown() {
  const [now, setNow] = useState(Date.now())
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])
  const left = Math.max(0, Math.ceil((target - now) / 1000))
  const parts = [['Days', Math.floor(left / 86400)], ['Hours', Math.floor(left / 3600) % 24], ['Minutes', Math.floor(left / 60) % 60], ['Seconds', left % 60]]
  return (
    <Card id="countdown" art={<Garden />}>
      <Heading eyebrow="शुभ घड़ी की प्रतीक्षा" title="Counting Down to Forever" />
      {left === 0 ? <p className="script">Today is the beginning of our forever ❤️</p> : (
        <div className="count" role="timer">
          {parts.map(([label, v]) => <div key={label}><b>{String(v).padStart(2, '0')}</b><span>{label}</span></div>)}
        </div>
      )}
      <p>{wedding.dateLabel}</p>
    </Card>
  )
}
