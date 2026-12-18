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
 * Plays a section by itself while it is on screen. It waits while the visitor
 * points at it or tabs into it. `stop` ends it for good.
 */
export function useShow(ref: RefObject<Element | null>, every: number, next: () => void, waits = true) {
  const moving = useMotion()
  const [playing, setPlaying] = useState(true)
  const latest = useRef(next)
  useEffect(() => {
    latest.current = next
  })

  useEffect(() => {
    const el = ref.current
    if (!moving || !playing || !el) return
    let timer = 0
    const step = () => {
      if (!waits || !el.matches(':hover, :focus-within')) latest.current()
    }
    const seen = new IntersectionObserver(
      ([entry]) => {
        clearInterval(timer)
        if (entry.isIntersecting) timer = window.setInterval(step, every)
      },
      { threshold: 0.35 },
    )
    seen.observe(el)
    return () => {
      seen.disconnect()
      clearInterval(timer)
    }
  }, [moving, playing, every, ref, waits])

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
    // Diagrams rest while nobody can see them.
    const live = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) target.toggleAttribute('data-rest', !isIntersecting)
    })
    // Pointing at a diagram makes everything in it flow faster.
    const speed = (event: Event) => {
      const rate = event.type === 'pointerenter' ? 2.5 : 1
      for (const animation of (event.currentTarget as Element).getAnimations({ subtree: true })) animation.updatePlaybackRate(rate)
    }
    const diagrams = [...document.querySelectorAll('[data-live]')]
    for (const el of diagrams) {
      live.observe(el)
      el.addEventListener('pointerenter', speed)
      el.addEventListener('pointerleave', speed)
    }
    return () => {
      for (const el of diagrams) {
        el.removeEventListener('pointerenter', speed)
        el.removeEventListener('pointerleave', speed)
      }
      seen.disconnect()
      live.disconnect()
    }
  }, [])
}
