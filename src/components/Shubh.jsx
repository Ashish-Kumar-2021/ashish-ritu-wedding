import { wedding } from '../config/wedding.js'
import { asset } from '../assets.js'
import Card from './Card.jsx'
import { BellArch, Garden, OmEmblem } from './Art.jsx'

const shloka = 'वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ । निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥'.split(' ')

export default function Shubh() {
  return (
    <Card id="shubh" art={<><BellArch /><Garden /></>} className="first">
      <p lang="hi" className="om">ॐ श्री गणेशाय नमः</p>
      <p lang="sa" className="shloka">
        {shloka.map((w, i) => (
          <span key={i}><span className="word" style={{ animationDelay: `${.6 + i * .28}s` }}>{w}</span>{w === '।' ? <br /> : ' '}</span>
        ))}
      </p>
      {wedding.art.ganesha ? <img className="ganesha" src={asset(wedding.art.ganesha)} alt="Shri Ganesha" /> : <OmEmblem />}
      <p className="scroll-cue">Scroll down</p>
    </Card>
  )
}
