import { useCallback, useEffect, useRef, useState } from 'react'

const KEY = 'wedding-music'
const muted = () => { try { return localStorage.getItem(KEY) === 'off' } catch { return false } }
const remember = (v) => { try { localStorage.setItem(KEY, v) } catch { /* private mode */ } }

export function useMusic({ src, volume, fadeSeconds }) {
  const audio = useRef(null)
  const frame = useRef(0)
  const [playing, setPlaying] = useState(false)
  const [blocked, setBlocked] = useState(false)
  const optedOut = useRef(muted())

  const play = useCallback(async () => {
    const a = audio.current
    if (!a || !a.paused) return
    a.volume = 0
    try {
      await a.play()
    } catch {
      setBlocked(true)
      return
    }
    setBlocked(false)
    cancelAnimationFrame(frame.current)
    const start = performance.now()
    const ramp = (now) => {
      a.volume = Math.max(0, Math.min(volume, ((now - start) / (fadeSeconds * 1000)) * volume))
      if (a.volume < volume && !a.paused) frame.current = requestAnimationFrame(ramp)
    }
    frame.current = requestAnimationFrame(ramp)
  }, [volume, fadeSeconds])

  useEffect(() => {
    const a = new Audio(src)
    a.loop = true
    a.preload = 'auto'
    audio.current = a
    const on = () => setPlaying(true)
    const off = () => setPlaying(false)
    a.addEventListener('play', on)
    a.addEventListener('pause', off)
    if (!optedOut.current) play()

    // pause while the tab is hidden, resume only if it was playing
    let resume = false
    const visibility = () => {
      if (document.hidden) { resume = !a.paused; a.pause() }
      else if (resume && !optedOut.current) a.play().catch(() => setBlocked(true))
    }
    document.addEventListener('visibilitychange', visibility)
    return () => {
      document.removeEventListener('visibilitychange', visibility)
      cancelAnimationFrame(frame.current)
      a.removeEventListener('play', on)
      a.removeEventListener('pause', off)
      a.pause()
    }
  }, [src, play])

  const toggle = () => {
    if (playing) {
      optedOut.current = true
      remember('off')
      audio.current.pause()
    } else {
      optedOut.current = false
      remember('on')
      play()
    }
  }
  // used by "Open invitation": never overrides a guest who muted
  const startIfAllowed = () => { if (!optedOut.current) play() }

  return { playing, blocked: blocked && !playing && !optedOut.current, toggle, startIfAllowed }
}
