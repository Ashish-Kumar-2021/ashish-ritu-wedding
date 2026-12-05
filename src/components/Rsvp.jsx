import { useState } from 'react'
import { wedding } from '../config/wedding.js'
import { PREVIEW } from '../assets.js'
import Card, { Heading } from './Card.jsx'
import { Corners } from './Art.jsx'

const whatsappLink = (d) => {
  const text = [
    `Wedding Blessings for ${wedding.groom} & ${wedding.bride}`,
    `Name: ${d.name.trim()}`,
    d.message.trim() && `Blessings: ${d.message.trim()}`,
  ]
    .filter(Boolean)
    .join('\n')
  return `https://wa.me/${wedding.rsvp.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`
}

const viaWhatsApp = wedding.rsvp.mode === 'whatsapp'

async function send(data) {
  const { mode, endpoint } = wedding.rsvp
  const res =
    mode === 'netlify'
      ? await fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams({ 'form-name': 'rsvp', ...data }).toString(),
        })
      : await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(data),
        })
  if (!res.ok || (mode === 'endpoint' && !endpoint)) throw new Error('Blessings not accepted')
}

const empty = { name: '', message: '', 'bot-field': '' }

export default function Rsvp() {
  const [data, setData] = useState(empty)
  const [state, setState] = useState('idle')
  const set = (e) => setData({ ...data, [e.target.name]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    if (!data.name.trim()) return
    setState('sending')
    try {
      if (viaWhatsApp) window.open(whatsappLink(data), '_blank', 'noopener')
      else if (!PREVIEW) await send(data)
      setState('done')
    } catch {
      setState('error')
    }
  }

  return (
    <Card id="rsvp" art={<Corners />}>
      <Heading eyebrow="आशीर्वाद" title="Your Blessings Mean Everything" />
      <div className="rsvp">
        {state === 'done' ? (
          <div className="py-6 text-center" role="status">
            <h3 className="script">Thank you, {data.name.trim()}</h3>
            <p className="mt-3 text-xl">
              We cannot wait to celebrate with you. Your blessings have filled our hearts.
            </p>
            {viaWhatsApp && (
              <p className="note">
                Your message is not sent until you press send in WhatsApp.{' '}
                <a href={whatsappLink(data)} target="_blank" rel="noopener noreferrer">
                  Open WhatsApp
                </a>
              </p>
            )}
            {!viaWhatsApp && PREVIEW && (
              <p className="note">Preview only: this message was not sent anywhere.</p>
            )}
            <button
              type="button"
              className="pill mt-5"
              onClick={() => {
                setData(empty)
                setState('idle')
              }}
            >
              Send another blessing
            </button>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-5">
            <input
              type="text"
              name="bot-field"
              value={data['bot-field']}
              onChange={set}
              className="hidden"
              tabIndex="-1"
              autoComplete="off"
            />
            <label className="field">
              Guest name
              <input
                id="rsvp-name"
                name="name"
                required
                maxLength="80"
                value={data.name}
                onChange={set}
                autoComplete="name"
                placeholder="Your full name"
              />
            </label>
            <label className="field">
              Message or blessings
              <textarea
                id="rsvp-message"
                name="message"
                rows="4"
                maxLength="1000"
                value={data.message}
                onChange={set}
                placeholder="Write your wishes for Ashish and Ritu"
              />
            </label>
            {state === 'error' && (
              <p role="alert" className="font-semibold text-red">
                Your message did not go through. Please check your connection and try again, or tell
                the family directly.
              </p>
            )}
            <button type="submit" className="pill solid w-full" disabled={state === 'sending'}>
              {state === 'sending'
                ? 'Sending…'
                : viaWhatsApp
                  ? 'Send on WhatsApp'
                  : 'Send Blessings'}
            </button>
          </form>
        )}
      </div>
    </Card>
  )
}