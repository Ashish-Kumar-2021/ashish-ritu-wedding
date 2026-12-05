import { useEffect, useRef, useState } from 'react'
import { wedding } from './config/wedding.js'
import { asset } from './assets.js'
import { useMusic } from './hooks/useMusic.js'
import { Music, Mute } from './components/Icons.jsx'
import { Monogram } from './components/Art.jsx'
import Shubh from './components/Shubh.jsx'
import ScrollCard from './components/ScrollCard.jsx'
import Families from './components/Families.jsx'
import Celebrations from './components/Celebrations.jsx'
import Countdown from './components/Countdown.jsx'
import Story from './components/Story.jsx'
import Rsvp from './components/Rsvp.jsx'
import Venue from './components/Venue.jsx'

function Cover({ onOpen, leaving, bg }) {
  const btnRef = useRef(null)

  useEffect(() => {
    btnRef.current?.focus()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  return (
    <div
      className={`cover ${leaving ? 'leaving' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Wedding invitation cover"
    >
      <div
        className={`cover-card ${bg ? 'has-bg' : ''}`}
        style={bg ? { backgroundImage: `url("${bg}")` } : undefined}
      >
        <p lang="hi" className="cover-ganesh">श्री गणेशाय नमः</p>
        <p lang="hi" className="cover-hindi">शुभ विवाह समारोह</p>

        <div className="cover-seal">
          <Monogram a={wedding.groom} b={wedding.bride} />
        </div>

        <p className="cover-kicker">
          The Wedding
          <span>Celebration of</span>
        </p>

        <h1 className="cover-names">
          {wedding.groom}
          <span className="cover-amp">&amp;</span>
          {wedding.bride}
        </h1>

        <div className="orn cover-orn" aria-hidden="true">❖</div>

        <p className="cover-date">{wedding.dateLabel}</p>

        <button ref={btnRef} type="button" className="cover-btn" onClick={onOpen}>
          Open Invitation
        </button>
      </div>
    </div>
  )
}

export default function App() {
  const music = useMusic({ ...wedding.music, src: asset(wedding.music.src) })
  const coverBg = wedding.art?.cover ? asset(wedding.art.cover) : ''
  const [entered, setEntered] = useState(false)
  const [leaving, setLeaving] = useState(false)

  // browsers that block autoplay allow it on the first tap anywhere (unless the guest muted)
  useEffect(() => {
    if (!entered || !music.blocked) return
    const first = (e) => {
      if (!e.target.closest?.('.music')) music.startIfAllowed()
    }
    addEventListener('click', first, true)
    addEventListener('keydown', first, true)
    return () => {
      removeEventListener('click', first, true)
      removeEventListener('keydown', first, true)
    }
  }, [entered, music.blocked])

  const openInvitation = () => {
    if (leaving) return
    music.startIfAllowed()
    setLeaving(true)
    setTimeout(() => setEntered(true), 800)
  }

  return (
    <>
      {!entered && <Cover onOpen={openInvitation} leaving={leaving} bg={coverBg} />}
      {(entered || leaving) && (
        <button
          type="button"
          className={`music ${music.playing ? 'on' : ''}`}
          onClick={music.toggle}
          aria-pressed={music.playing}
        >
          {music.playing ? <Music size={18} /> : <Mute size={18} />}
          <span>{music.playing ? 'Music On' : music.blocked ? 'Tap to Play Music' : 'Music Off'}</span>
        </button>
      )}
      <main>
        <Shubh />
        <ScrollCard />
        <Families />
        <Celebrations />
        <Countdown />
        <Story />
        <Rsvp />
        <Venue />
      </main>
    </>
  )
}