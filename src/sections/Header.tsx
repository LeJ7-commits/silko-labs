import { Mark } from '../Mark.tsx'

export function Header() {
  return (
    <div className="on-dark bg-field text-paper">
      <header className="wrap flex min-h-18 items-center gap-x-8 pt-2">
        <a href="#top" className="mr-auto flex items-center gap-3 py-2 text-xl font-extrabold tracking-tight" translate="no">
          <Mark mono className="size-8" />
          Silko Labs
        </a>
        <nav aria-label="Main" className="hidden items-center gap-8 font-semibold md:flex">
          <a className="py-3 hover:underline hover:underline-offset-6" href="#services">Services</a>
          <a className="py-3 hover:underline hover:underline-offset-6" href="#pilots">Pilots</a>
          <a className="py-3 hover:underline hover:underline-offset-6" href="#team">Team</a>
        </nav>
        <a className="link py-3 font-semibold md:hidden" href="#contact">Contact</a>
      </header>
    </div>
  )
}
