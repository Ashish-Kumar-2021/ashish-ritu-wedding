// Local preview of dist/ : npm run dev
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import path from 'node:path'

const types = {
  html: 'text/html; charset=utf-8',
  js: 'text/javascript',
  css: 'text/css',
  svg: 'image/svg+xml',
  mp3: 'audio/mpeg',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp'
}

createServer(async (req, res) => {
  try {
    const cleanUrl = decodeURIComponent(req.url.split('?')[0])
    const relPath = cleanUrl.endsWith('/') ? cleanUrl + 'index.html' : cleanUrl
    const safePath = path.normalize(relPath).replace(/^(\.\.[/\\])+/, '')
    const file = path.join('dist', safePath)
    const body = await readFile(file)
    const ext = path.extname(file).slice(1).toLowerCase()
    res.writeHead(req.method === 'GET' ? 200 : 405, {
      'Content-Type': types[ext] || 'application/octet-stream'
    })
    res.end(body)
  } catch {
    res.writeHead(404)
    res.end('Not found')
  }
}).listen(5173, () => console.log('http://localhost:5173'))