import { useEntrances } from './lib/motion.ts'
import { MotionButton } from './Moving.tsx'
import { Close } from './sections/Close.tsx'
import { Hero } from './sections/Hero.tsx'
import { Logos } from './sections/Logos.tsx'
import { Loom } from './sections/Loom.tsx'
import { Papers } from './sections/Papers.tsx'
import { Pilots } from './sections/Pilots.tsx'
import { Scale } from './sections/Scale.tsx'
import { System } from './sections/System.tsx'
import { Team } from './sections/Team.tsx'

export default function App() {
  useEntrances()
  return (
    <div id="top">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <MotionButton />
      <main id="main">
        <Hero />
        <Logos />
        <Loom />
        <System />
        <Papers />
        <Scale />
        <Pilots />
        <Team />
      </main>
      <Close />
    </div>
  )
}
