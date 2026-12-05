# Ashish ❤️ Ritu wedding invitation

## Before you share it
Open `src/config/wedding.js` and replace every SAMPLE value: date, city, event dates/times/venues,
venue name, address and `mapQuery`. Set `siteUrl` once you know your web address.
Also read the story text there and make it your own.

## Run and build
    npm install
    npm run dev      # http://localhost:5173
    npm run build    # creates dist/

## Deploy
**Netlify or Vercel.** Push this folder to GitHub and import it. Build settings come from
`netlify.toml` / `vercel.json`. Replies go to WhatsApp, so no form service is needed:
set `rsvp.whatsapp` to the family's number and send a test reply.
To collect replies in Netlify instead, set `rsvp.mode: 'netlify'` and enable form detection.

## Photos
Put files in `public/photos/` and update `gallery` in the config.

## Music
Replace `public/music/wedding-theme.mp3` (or change `music.src`). The included track is an original
synthesised piece made by `tools/make_music.py`; it uses no samples or third-party recordings.
Use only audio you have the right to publish.

## Link preview image
Add a 1200×630 photo as `public/share.jpg` and set `siteUrl`, so WhatsApp shows a picture.

## Autoplay
Most phones block sound until the guest touches the page. The button then reads
"Tap to Play Music", and the first tap anywhere starts it unless the guest has muted.
On iPhone the volume fade-in is ignored by the system.

## Artwork
The artwork is drawn in `src/components/Art.jsx`. To show your own Ganesha illustration,
put it in `public/art/` and set `art.ganesha` in the config.
