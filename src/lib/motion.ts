import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type RefObject } from 'react'

// <html data-motion> is the one switch. A script in index.html sets it from the
// system setting before the first paint; the round button changes it.
const listeners = new Set<() => void>()
export const isMoving = () => document.documentElement.dataset.motion === 'on'

function subscribe(notify: () => void) {
  listeners.add(notify)
  return () => {
    listeners.delete(notify)
  }
}

export const useMotion = () => useSyncExternalStore(subscribe, isMoving, () => true)

export function setMotion(on: boolean) {
  document.documentElement.dataset.motion = on ? 'on' : 'off'
  listeners.forEach((notify) => notify())
}

/**
 * Plays a section by itself while it is on screen. `stop` ends the show for
 * good: call it when the visitor takes over.
 */
export function useShow(ref: RefObject<Element | null>, every: number, next: () => void) {
  const moving = useMotion()
  const [playing, setPlaying] = useState(true)
  const latest = useRef(next)
  useEffect(() => {
    latest.current = next
  })

  useEffect(() => {
    if (!moving || !playing || !ref.current) return
    let timer = 0
    const seen = new IntersectionObserver(
      ([entry]) => {
        clearInterval(timer)
        if (entry.isIntersecting) timer = window.setInterval(() => latest.current(), every)
      },
      { threshold: 0.35 },
    )
    seen.observe(ref.current)
    return () => {
      seen.disconnect()
      clearInterval(timer)
    }
  }, [moving, playing, every, ref])

  const stop = useCallback(() => setPlaying(false), [])
  return { playing: playing && moving, stop }
}

/** Marks each [data-enter] element when it comes into view. CSS does the rest. */
export function useEntrances() {
  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.setAttribute('data-seen', '')
          seen.unobserve(entry.target)
        }
      },
      { threshold: 0.2 },
    )
    document.querySelectorAll('[data-enter]').forEach((el) => seen.observe(el))
    return () => seen.disconnect()
  }, [])
}
