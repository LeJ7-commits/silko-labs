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
import { WordBand } from './sections/WordBand.tsx'

export default function App() {
  useEntrances()
  return (
    <div id="top">
      <a href="#main" className="sr-only z-50 bg-paper px-4 py-3 font-bold text-ink focus:not-sr-only focus:absolute focus:top-3 focus:left-3">
        Skip to content
      </a>
      <main id="main">
        <Hero />
        <Logos />
        <Loom />
        <System />
        <WordBand />
        <Papers />
        <Scale />
        <Pilots />
        <Team />
      </main>
      <Close />
      <MotionButton />
    </div>
  )
}
