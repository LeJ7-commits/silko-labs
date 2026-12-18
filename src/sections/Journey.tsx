import { useEffect, useRef, useState } from 'react'
import { Hem, Title } from '../Moving.tsx'
import { Mark } from '../Mark.tsx'
import { Silk } from '../Silk.tsx'

const STEPS = [
  { name: 'Scan', text: 'The letter stays on your servers.' },
  { name: 'Clean', text: 'We change the text to one script. We hide personal data.' },
  { name: 'Read', text: 'A small open model reads the text.' },
  { name: 'Answer', text: 'Each answer shows its source.' },
]

/** One letter goes through four steps. The scroll position selects the step. */
export function Journey() {
  const track = useRef<HTMLElement>(null)
  const [step, setStep] = useState(0)

  useEffect(() => {
    let frame = 0
    const measure = () => {
      frame = 0
      const box = track.current!.getBoundingClientRect()
      const progress = -box.top / (box.height - innerHeight)
      track.current!.style.setProperty('--progress', String(Math.max(0, Math.min(1, progress))))
      setStep(Math.max(0, Math.min(STEPS.length - 1, Math.floor(progress * STEPS.length))))
    }
    const onScroll = () => {
      frame ||= requestAnimationFrame(measure)
    }
    measure()
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('scroll', onScroll)
      removeEventListener('resize', onScroll)
    }
  }, [])

  const go = (i: number) => {
    const el = track.current!
    const top = el.getBoundingClientRect().top + scrollY
    scrollTo({ top: top + ((i + 0.5) / STEPS.length) * (el.offsetHeight - innerHeight) })
  }

  return (
    <section ref={track} className="journey on-dark bg-ink text-paper" data-step={step}>
      <Hem color="ink" />
      <div className="journey-pin">
        <div className="wrap flex items-baseline justify-between gap-8">
          <Title className="text-section" text="Follow one letter" />
          <p className="hidden font-semibold text-field-text sm:block">All steps run on your servers.</p>
        </div>

        <div className="scene wrap" aria-hidden="true">
          <div className="letter">
            <div className="letter-raw">
              <p>Ҳурматли Алишер!</p>
              <p>Тел: 90 OOO 00 00</p>
              <p>Tўлов муддати l5 кунгача узайтирилди.</p>
            </div>
            <div className="letter-clean">
              <p>Hurmatli <b className="redact">Alisher</b>!</p>
              <p>Tel: <b className="redact">90 000 00 00</b></p>
              <p>To‘lov muddati <b className="source">15 kungacha</b> uzaytirildi.</p>
            </div>
            <div className="beam" />
          </div>
          <svg className="strands" viewBox="0 0 300 300" preserveAspectRatio="none">
            {[40, 84, 128, 172, 216, 260].map((y, i) => (
              <g key={y}>
                <path d={`M0 ${y}C150 ${y} 150 ${130 + i * 8} 300 ${130 + i * 8}`} pathLength={1} style={{ transitionDelay: `${i * 70}ms` }} />
                <path className="bead" d={`M0 ${y}C150 ${y} 150 ${130 + i * 8} 300 ${130 + i * 8}`} pathLength={1} style={{ animationDelay: `${i * -370}ms` }} />
              </g>
            ))}
          </svg>
          <div className="weaver">
            <Silk cover className="absolute inset-[1%] size-[98%]" />
            <Mark className="absolute inset-0 size-full" />
          </div>
          <div className="reply">
            <p className="reply-q">To‘lov muddati necha kun?</p>
            <p className="reply-a">15 kun</p>
            <p className="reply-gloss">The payment time is 15 days.</p>
          </div>
        </div>

        <ol className="wrap steps">
          {STEPS.map((item, i) => (
            <li key={item.name} className={i === step ? 'is-now' : ''}>
              <button type="button" onClick={() => go(i)} aria-current={i === step ? 'step' : undefined}>{item.name}</button>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>
        <div className="journey-bar" />
      </div>
    </section>
  )
}
