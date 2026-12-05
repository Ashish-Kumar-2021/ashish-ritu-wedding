import { wedding } from '../config/wedding.js'
import Card from './Card.jsx'
import { BellArch, Garden } from './Art.jsx'

export default function Families() {
  return (
    <Card id="families" art={<><BellArch /><Garden /></>} className="framed">
      <p><em>With the blessings of our families,</em></p>
      <p>we joyfully invite you to celebrate the beginning of our beautiful journey together.</p>
      <p className="name big">{wedding.groom}</p>
      {wedding.groomParents && <p className="small">{wedding.groomParents}</p>}
      <p className="amp">weds</p>
      <p className="name big">{wedding.bride}</p>
      {wedding.brideParents && <p className="small">{wedding.brideParents}</p>}
      <p className="small">Together with our families, we invite you to join us for our wedding celebration. Your presence and blessings will make our special day even more memorable.</p>
      <p lang="hi" className="blessing">आपकी उपस्थिति एवं शुभ आशीर्वाद हमारे लिए अनमोल होंगे।</p>
    </Card>
  )
}
