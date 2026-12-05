import { wedding } from '../config/wedding.js'
import Card, { Heading } from './Card.jsx'
import { Corners } from './Art.jsx'

export default function Story() {
  return (
    <Card id="story" art={<Corners />}>
      <Heading eyebrow="हमारी कहानी" title="Two Hearts, One Beautiful Journey" />
      <ol className="timeline">
        {wedding.story.map((s) => <li key={s.title}><h3>{s.title}</h3><p>{s.text}</p></li>)}
      </ol>
    </Card>
  )
}
