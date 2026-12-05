// Build: node build.mjs            → dist/ (deploy this)
//        node build.mjs --preview  → preview/invitation.html (one self-contained file)
import { build } from 'esbuild'
import { compile } from 'tailwindcss'
import { createRequire } from 'node:module'
import { cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { wedding } from './src/config/wedding.js'

const preview = process.argv.includes('--preview')
const require = createRequire(import.meta.url)
const FONTS = 'https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700&family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Pinyon+Script&family=Tiro+Devanagari+Sanskrit&display=swap'
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))

// styles
async function sources(dir) {
  const out = []
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name)
    if (e.isDirectory()) out.push(...await sources(p))
    else if (/\.(jsx?|html)$/.test(e.name)) out.push(await readFile(p, 'utf8'))
  }
  return out
}
const tw = await compile(await readFile('src/styles.css', 'utf8'), {
  base: process.cwd(),
  loadStylesheet: async () => {
    const file = require.resolve('tailwindcss/index.css')
    return { path: file, base: path.dirname(file), content: await readFile(file, 'utf8') }
  },
})
const candidates = (await sources('src')).join('\n').split(/[\s"'`{}<>;]+/).filter(Boolean)
const { transform } = await import('esbuild')
const css = (await transform(tw.build(candidates), { loader: 'css', minify: true, target: ['safari16', 'chrome111'] })).code

// photos and music, inlined only for the one-file preview
const assets = {}
if (preview) {
  const types = { svg: 'image/svg+xml', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp', mp3: 'audio/mpeg' }
  for (const f of [wedding.music.src, wedding.art.ganesha, ...wedding.gallery.map((p) => p.src)].filter(Boolean)) {
    assets[f] = `data:${types[f.split('.').pop().toLowerCase()]};base64,${(await readFile(path.join('public', f))).toString('base64')}`
  }
}

const js = (await build({
  entryPoints: ['src/main.jsx'], bundle: true, minify: true, write: false, format: 'iife', jsx: 'automatic',
  target: ['es2020'],
  define: { 'process.env.NODE_ENV': '"production"', __PREVIEW__: String(preview), __ASSETS__: JSON.stringify(assets) },
})).outputFiles[0].text

const title = `${wedding.groom} ❤️ ${wedding.bride} | Wedding Invitation`
const description = `With the blessings of our families, join us to celebrate the wedding of ${wedding.groom} and ${wedding.bride} on ${wedding.dateLabel}.`

if (preview) {
  await mkdir('preview', { recursive: true })
  await writeFile('preview/invitation.html', `<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(wedding.groom)} and ${esc(wedding.bride)} Wedding</title>
<link rel="stylesheet" href="${FONTS.replace(/&/g, '&amp;')}">
<style>${css}</style>
<div id="root"></div>
<script>${js.replace(/<\/script/gi, '<\\/script')}</script>
`)
  console.log('Built preview/invitation.html')
} else {
  await rm('dist', { recursive: true, force: true })
  await cp('public', 'dist', { recursive: true })
  const site = wedding.siteUrl.replace(/\/$/, '')
  const seo = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:title" content="${esc(title)}">`,
    `<meta property="og:description" content="${esc(description)}">`,
    site && `<link rel="canonical" href="${esc(site)}/">`,
    site && `<meta property="og:url" content="${esc(site)}/">`,
    site && `<meta property="og:image" content="${esc(site)}/share.jpg">`,
    `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'Event', name: title, startDate: wedding.dateTime, description, location: { '@type': 'Place', name: wedding.venue.name, address: wedding.venue.address } }).replace(/</g, '\\u003c')}</script>`,
  ].filter(Boolean).join('\n')
  const html = (await readFile('index.html', 'utf8'))
    .replace('%SEO%', () => seo)
    .replace('%FONTS%', () => FONTS.replace(/&/g, '&amp;'))
    .replace('%NOSCRIPT%', () => `<p style="color:#3b3a1f;text-align:center;padding:2rem">${esc(description)} Please turn on JavaScript to see the full invitation.</p>`)
  await writeFile('dist/index.html', html)
  await writeFile('dist/app.css', css)
  await writeFile('dist/app.js', js)
  console.log('Built dist/')
}
