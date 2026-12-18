import { Close } from './sections/Close.tsx'
import { Digits } from './sections/Digits.tsx'
import { Hero } from './sections/Hero.tsx'
import { Journey } from './sections/Journey.tsx'
import { Papers } from './sections/Papers.tsx'
import { Pilots } from './sections/Pilots.tsx'
import { Scale } from './sections/Scale.tsx'
import { Team } from './sections/Team.tsx'
import { WordBand } from './sections/WordBand.tsx'

export default function App() {
  return (
    <div id="top">
      <a href="#main" className="sr-only z-50 bg-paper px-4 py-3 font-bold text-ink focus:not-sr-only focus:absolute focus:top-3 focus:left-3">
        Skip to content
      </a>
      <main id="main">
        <Hero />
        <WordBand />
        <Papers />
        <Scale />
        <Digits />
        <Journey />
        <Pilots />
        <Team />
      </main>
      <Close />
    </div>
  )
}
