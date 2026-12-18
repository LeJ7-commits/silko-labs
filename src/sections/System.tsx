import type { CSSProperties, ReactNode } from 'react'
import { Hem, Title } from '../Moving.tsx'
import { Mark } from '../Mark.tsx'
import { Silk } from '../Silk.tsx'

type Box = { x: number; y: number; w: number; h: number }
type Plan = {
  size: [number, number]
  wall: Box
  inputs: Box[]
  clean: Box
  model: Box
  modelLabel: [number, number, 'middle' | 'end']
  outputs: Box[]
  pipes: { in: string[]; mid: string[]; out: string[]; back: string }
  note: [number, number]
  font: number
}

const INPUTS = ['Contracts', 'Letters', 'Scans', 'Records']
const OUTPUTS = [
  ['Answer', 'with its source'],
  ['Alert', 'signature missing'],
  ['Priority', 'urgent case first'],
]

const box = (x: number, y: number, w: number, h: number): Box => ({ x, y, w, h })

const WIDE: Plan = {
  size: [1280, 588],
  wall: box(8, 30, 1264, 548),
  inputs: [80, 180, 280, 380].map((y) => box(48, y, 196, 78)),
  clean: box(384, 156, 216, 226),
  model: box(728, 164, 210, 210),
  modelLabel: [833, 138, 'middle'],
  outputs: [84, 222, 360].map((y) => box(1032, y, 208, 96)),
  pipes: {
    in: [119, 219, 319, 419].map((y, i) => `M244 ${y}C324 ${y} 304 ${224 + i * 30} 384 ${224 + i * 30}`),
    mid: [236, 269, 302].map((y) => `M600 ${y}H728`),
    out: [132, 270, 408].map((y, i) => `M938 ${236 + i * 33}C994 ${236 + i * 33} 976 ${y} 1032 ${y}`),
    back: 'M1136 456V484Q1136 508 1112 508H857Q833 508 833 484V374',
  },
  note: [984, 546],
  font: 25,
}

const TALL: Plan = {
  size: [400, 1010],
  wall: box(4, 22, 392, 980),
  inputs: [[22, 62], [204, 62], [22, 132], [204, 132]].map(([x, y]) => box(x, y, 174, 58)),
  clean: box(92, 268, 216, 190),
  model: box(120, 552, 160, 160),
  modelLabel: [104, 640, 'end'],
  outputs: [786, 852, 918].map((y) => box(56, y, 256, 58)),
  pipes: {
    in: [66, 152, 248, 334].map((x, i) => `M${x} 120V190C${x} 236 ${155 + i * 30} 222 ${155 + i * 30} 268`),
    mid: [170, 200, 230].map((x) => `M${x} 458V552`),
    out: [110, 184, 258].map((x, i) => `M${170 + i * 30} 712C${170 + i * 30} 752 ${x} 746 ${x} 786`),
    back: 'M312 881H342Q362 881 362 861V652Q362 632 342 632H280',
  },
  note: [0, 0],
  font: 21,
}

/** Things that travel along a pipe. Each one starts at a different time. */
function Flow({ pipe, count, seconds, shift, children }: { pipe: string; count: number; seconds: number; shift: number; children: ReactNode }) {
  return Array.from({ length: count }, (_, n) => (
    <g key={n} className="parcel" style={{ offsetPath: `path("${pipe}")`, '--at': (n + 0.5) / count, '--t': `${seconds}s`, '--d': `${-seconds * (n / count + shift)}s` } as CSSProperties}>
      {children}
    </g>
  ))
}

function Diagram({ plan, tall = false, className }: { plan: Plan; tall?: boolean; className: string }) {
  const { size: [w, h], wall, inputs, clean, model, outputs, pipes, modelLabel, note, font } = plan
  const place = { left: `${(model.x / w) * 100}%`, top: `${(model.y / h) * 100}%`, width: `${(model.w / w) * 100}%` }
  return (
    <div className={`system relative ${className}`} data-live aria-hidden="true">
      <svg viewBox={`0 0 ${w} ${h}`} className="block w-full overflow-visible">
        <rect className="wall" {...{ x: wall.x, y: wall.y, width: wall.w, height: wall.h }} rx={40} />
        <rect x={wall.x + 44} y={wall.y - 22} width={font * 8.1} height={44} rx={22} fill="var(--color-saffron)" />
        <text x={wall.x + 44 + font * 4.05} y={wall.y + 8} textAnchor="middle" fontSize={font * 0.92} fontWeight={800} fill="var(--color-ink)">Your servers</text>

        {[...pipes.in, ...pipes.mid, ...pipes.out].map((d) => <path key={d} className="pipe" d={d} />)}
        <path className="pipe is-back" d={pipes.back} />

        {pipes.in.map((d, i) => (
          <Flow key={d} pipe={d} count={2} seconds={3.2} shift={i * 0.23}>
            <g transform={`rotate(${[-14, 10, -8, 16][i]})`}>
              <rect x={-12} y={-15} width={24} height={30} rx={2} fill="var(--color-sheet)" />
              <path d="M-7-7H7M-7 0H4M-7 7H6" stroke="var(--color-madder)" strokeWidth={2.5} />
            </g>
          </Flow>
        ))}
        {pipes.mid.map((d, i) => (
          <Flow key={d} pipe={d} count={3} seconds={2.4} shift={i * 0.11}>
            <circle r={7} fill="var(--color-hit)" />
          </Flow>
        ))}
        {pipes.out.map((d, i) => (
          <Flow key={d} pipe={d} count={2} seconds={2.4} shift={i * 0.17}>
            <path d="M0-13L10 0 0 13-10 0Z" fill="var(--color-saffron)" />
          </Flow>
        ))}
        <Flow pipe={pipes.back} count={4} seconds={6} shift={0}>
          <circle r={6} fill="var(--color-paper)" />
        </Flow>

        {inputs.map((b, i) => (
          <g key={i} className="node">
            <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={b.h / 2} fill="var(--color-sheet)" />
            <path d={['M2 0H15L22 7V28H2ZM6 13H18M6 20H18', 'M0 4H26V25H0ZM0 4L13 16 26 4', 'M0 8V0H8M18 0H26V8M26 20V28H18M8 28H0V20M0 14H26', 'M0 2H26V26H0ZM0 10H26M0 18H26M9 2V26'][i]} transform={`translate(${b.x + 24} ${b.y + b.h / 2 - 14})`} fill="none" stroke="var(--color-madder)" strokeWidth={2.5} />
            <text x={b.x + 62} y={b.y + b.h / 2 + font * 0.34} fontSize={font * 0.9} fontWeight={700} fill="var(--color-ink)">{INPUTS[i]}</text>
          </g>
        ))}

        <g transform={`translate(${clean.x} ${clean.y})`}>
          <rect width={clean.w} height={clean.h} rx={28} fill="var(--color-ink)" />
          <text x={24} y={44} fontSize={font * 1.15} fontWeight={800} fill="var(--color-paper)">Clean</text>
          <g fontFamily="var(--font-doc)" fontSize={24} fill="var(--color-paper)" transform={`translate(24 ${clean.h * 0.47})`}>
            <text>Тўлов</text>
            <text x={94} fill="var(--color-hit)">to‘lov</text>
            <path d="M70-7H84M79-12L84-7 79-2" fill="none" stroke="var(--color-hit)" strokeWidth={2} />
            <text y={clean.h * 0.28}>Alisher</text>
            <text x={94} y={clean.h * 0.28} fontFamily="var(--font-sans)" fontSize={19} fontWeight={600} fill="var(--color-hit)">hidden</text>
            <rect className="mask" x={-4} y={clean.h * 0.28 - 22} width={84} height={29} rx={14.5} fill="var(--color-hit)" />
          </g>
        </g>

        <text x={modelLabel[0]} y={modelLabel[1]} textAnchor={modelLabel[2]} fontSize={font * 1.15} fontWeight={800} fill="var(--color-paper)">{tall ? 'Read' : 'Read and check'}</text>

        {outputs.map((b, i) => (
          <g key={i} className="node-out" style={{ '--i': i } as CSSProperties}>
            <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={tall ? b.h / 2 : 28} fill="var(--color-saffron)" />
            <text x={b.x + 24} y={b.y + b.h / 2 + (tall ? font * 0.34 : -4)} fontSize={font * (tall ? 0.95 : 1.1)} fontWeight={800} fill="var(--color-ink)">{OUTPUTS[i][0]}</text>
            <text x={b.x + (tall ? 110 : 24)} y={b.y + b.h / 2 + (tall ? font * 0.3 : 24)} fontSize={tall ? 16 : 20} fontWeight={600} fill="var(--color-ink)">{OUTPUTS[i][1]}</text>
          </g>
        ))}
        {!tall && <text x={note[0]} y={note[1]} textAnchor="middle" fontSize={24} fontWeight={700} fill="var(--color-paper)">Your team corrects it</text>}
      </svg>
      <div className="absolute aspect-square" style={place}>
        <Silk cover className="absolute inset-[1%] size-[98%]" />
        <Mark className="absolute inset-0 size-full" />
      </div>
    </div>
  )
}

/** The whole product in one picture. It flows all the time and never leaves the wall. */
export function System() {
  return (
    <section id="system" className="scene-section on-dark bg-field text-paper">
      <Hem color="field" />
      <div className="wrap pt-16 pb-24 md:pt-28 md:pb-36">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
          <Title className="text-display max-w-[12ch]" text="Then AI reads every document" />
          <p className="max-w-[26ch] text-title font-semibold">Your documents stay on your servers.</p>
        </div>
        <p className="sr-only">
          Contracts, letters, scans and records go in. The system cleans them and hides names. A small model reads them. Your team gets answers with their source, alerts and a priority list. Your team corrects the results, and the corrections go back to the model.
        </p>
        <Diagram plan={WIDE} className="mt-16 hidden lg:block" />
        <Diagram plan={TALL} tall className="mx-auto mt-14 max-w-[32rem] lg:hidden" />
      </div>
    </section>
  )
}
