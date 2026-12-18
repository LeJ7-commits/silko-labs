import { Boundary } from './sections/Boundary.tsx'
import { Close } from './sections/Close.tsx'
import { Evidence } from './sections/Evidence.tsx'
import { Header } from './sections/Header.tsx'
import { Hero } from './sections/Hero.tsx'
import { NumberCheck } from './sections/NumberCheck.tsx'
import { Pilots } from './sections/Pilots.tsx'
import { Services } from './sections/Services.tsx'
import { Team } from './sections/Team.tsx'

export default function App() {
  return (
    <div id="top">
      <a href="#main" className="sr-only z-50 bg-paper px-4 py-3 font-bold text-ink focus:not-sr-only focus:absolute focus:top-3 focus:left-3">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Evidence />
        <NumberCheck />
        <Services />
        <Boundary />
        <Pilots />
        <Team />
      </main>
      <Close />
    </div>
  )
}
