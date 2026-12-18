import { useSyncExternalStore } from 'react'

// One switch for every moving thing. Starts off when the system asks for less motion.
let override: boolean | undefined
const listeners = new Set<() => void>()
const query = () => matchMedia('(prefers-reduced-motion: reduce)')

const read = () => override ?? !query().matches

function subscribe(notify: () => void) {
  listeners.add(notify)
  const media = query()
  media.addEventListener('change', notify)
  return () => {
    listeners.delete(notify)
    media.removeEventListener('change', notify)
  }
}

export const useMotion = () => useSyncExternalStore(subscribe, read, () => true)

export function setMotion(on: boolean) {
  override = on
  document.documentElement.dataset.motion = on ? 'on' : 'off'
  listeners.forEach((notify) => notify())
}
