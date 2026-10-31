import { ArrowRight, ArrowUp, CheckCircle, Database, FilePy, FileText, Lightning, Sparkle, Trophy, UploadSimple } from '@phosphor-icons/react'
import type { CSSProperties, ReactNode } from 'react'
import { siHuggingface } from 'simple-icons'

const chip = 'flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-[12.5px] font-medium text-ink shadow-[0_1px_2px_rgb(16_24_40/0.06),0_8px_20px_-10px_rgb(16_24_40/0.18)] ring-1 ring-line'

function BrandMark({ path, color }: { path: string; color: string }) {
  return (
    <svg viewBox="0 0 24 24" className="size-4 shrink-0" style={{ fill: color }} aria-hidden="true">
      <path d={path} />
    </svg>
  )
}

function Describe() {
  return (
    <div className="w-[228px] rounded-2xl bg-white p-3.5 shadow-[0_12px_30px_-14px_rgb(16_24_40/0.3)] ring-1 ring-line">
      <p className="flex items-center gap-1.5 text-[11px] font-medium text-ink-3">
        <Sparkle size={12} weight="fill" className="text-accent" /> New task
      </p>
      <p className="mt-2 text-[13.5px] leading-[1.45] text-ink">
        Predict which customers churn next quarter
        <span className="caret" />
      </p>
      <div className="mt-3 flex items-center justify-between">
        <span className="rounded-md bg-subtle px-2 py-0.5 font-mono text-[10.5px] text-ink-3">Enter</span>
        <span className="sv-send grid size-7 place-items-center rounded-lg bg-accent text-white">
          <ArrowUp size={13} weight="bold" />
        </span>
      </div>
    </div>
  )
}

function Source() {
  return (
    <div className="relative h-[150px] w-[220px]">
      <span className={`${chip} sv-fan absolute top-0 left-2 [--r:-5deg] [--x:-6px]`}>
        <UploadSimple size={15} weight="bold" className="text-ink-2" /> telco_churn.csv
      </span>
      <span className={`${chip} sv-fan absolute top-[52px] left-7 [--r:2deg] [--x:6px]`}>
        <Database size={15} weight="duotone" className="text-[#20beff]" /> Kaggle
      </span>
      <span className={`${chip} sv-fan absolute top-[104px] left-3 [--r:-2deg] [--x:-2px]`}>
        <BrandMark path={siHuggingface.path} color="#e8b100" /> Hugging Face
      </span>
    </div>
  )
}

function Clean() {
  const rows = [
    ['12', '70.35'],
    ['4', null],
    ['61', '104.20'],
  ]
  return (
    <div className="w-[230px] overflow-hidden rounded-2xl bg-white font-mono text-[11.5px] shadow-[0_12px_30px_-14px_rgb(16_24_40/0.3)] ring-1 ring-line">
      <div className="grid grid-cols-2 border-b border-line bg-subtle px-3 py-1.5 text-[10.5px] text-ink-3">
        <span>tenure</span>
        <span>TotalCharges</span>
      </div>
      {rows.map(([tenure, total], i) => (
        <div key={i} className={`grid grid-cols-2 items-center px-3 py-2 ${i < rows.length - 1 ? 'border-b border-line' : ''}`}>
          <span className="text-ink-2">{tenure}</span>
          {total ? (
            <span className="text-ink">{total}</span>
          ) : (
            <span className="flex items-center gap-1.5">
              <span className="sv-strike relative text-[#e5484d]">N/A</span>
              <ArrowRight size={10} className="text-ink-3" />
              <span className="sv-fix rounded bg-accent-soft px-1 text-accent">29.85</span>
            </span>
          )}
        </div>
      ))}
    </div>
  )
}

function Model() {
  const options = ['Logistic regression', 'Random forest', 'Gradient boosting']
  return (
    <ul className="w-[220px] space-y-1.5">
      {options.map((option, i) => {
        const picked = i === options.length - 1
        return (
          <li
            key={option}
            className={`${chip} ${picked ? 'sv-pick' : 'opacity-70'}`}
            style={{ '--sd': `${i * 80}ms` } as CSSProperties}
          >
            <span
              className={`grid size-4 place-items-center rounded-full ring-1 ${picked ? 'bg-accent text-white ring-accent' : 'ring-line-strong'}`}
            >
              {picked && <span className="size-1.5 rounded-full bg-white" />}
            </span>
            {option}
            {picked && <CheckCircle size={15} weight="fill" className="ml-auto text-accent" />}
          </li>
        )
      })}
    </ul>
  )
}

function Train() {
  const d = 'M4 14 C 30 70, 50 90, 80 102 S 140 118, 170 121 S 210 124, 236 125'
  return (
    <div className="w-[240px] rounded-2xl bg-white p-3 shadow-[0_12px_30px_-14px_rgb(16_24_40/0.3)] ring-1 ring-line">
      <div className="flex items-center justify-between text-[11px]">
        <span className="flex items-center gap-1.5 font-medium text-ink">
          <Lightning size={12} weight="fill" className="text-accent" /> Kaggle GPU
        </span>
        <span className="flex items-center gap-1.5 font-mono text-ink-3">
          <span className="live-dot" /> epoch 14/20
        </span>
      </div>
      <svg viewBox="0 0 240 132" className="mt-2 block h-auto w-full" aria-hidden="true">
        <defs>
          <linearGradient id="sv-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3048ff" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#3048ff" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[30, 62, 94, 126].map((y) => (
          <line key={y} x1="0" x2="240" y1={y} y2={y} className="stroke-line" />
        ))}
        <path d={`${d} L236 132 L4 132 Z`} fill="url(#sv-area)" />
        <path d={d} pathLength={1} fill="none" stroke="#3048ff" strokeWidth="2.25" strokeLinecap="round" className="sv-draw" />
        <circle cx="236" cy="125" r="3.5" fill="#3048ff" className="sv-dot" />
      </svg>
    </div>
  )
}

function Evaluate() {
  const rounds = [0.46, 0.62, 0.92, 0.7, 0.8]
  return (
    <div className="flex h-[150px] w-[220px] items-end justify-between gap-2.5">
      {rounds.map((value, i) => {
        const best = value === Math.max(...rounds)
        return (
          <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
            {best && <Trophy size={16} weight="fill" className="text-accent" />}
            <span
              className={`sv-bar w-full rounded-lg ${best ? 'bg-accent shadow-[0_10px_24px_-10px_rgb(48_72_255/0.8)]' : 'bg-white ring-1 ring-line'}`}
              style={{ height: `${value * 100}%`, '--sd': `${i * 70}ms` } as CSSProperties}
            />
            <span className={`font-mono text-[10px] ${best ? 'text-ink' : 'text-ink-3'}`}>R{i + 1}</span>
          </div>
        )
      })}
    </div>
  )
}

function Export() {
  return (
    <div className="relative h-[150px] w-[220px]">
      <span className={`${chip} absolute top-0 left-6 w-[180px] opacity-60 [transform:rotate(-6deg)]`}>
        <FileText size={15} weight="duotone" className="text-ink-3" /> requirements.txt
      </span>
      <span className={`${chip} absolute top-[34px] left-3 w-[190px] opacity-80 [transform:rotate(3deg)]`}>
        <FilePy size={15} weight="duotone" className="text-ink-3" /> preprocess.py
      </span>
      <span className={`${chip} sv-lift absolute top-[72px] left-5 w-[200px]`}>
        <FilePy size={15} weight="duotone" className="text-accent" /> inference.py
        <span className="ml-auto rounded-md bg-accent px-1.5 py-0.5 text-[10px] text-white">Ready</span>
      </span>
    </div>
  )
}

const VISUALS: ReactNode[] = [<Describe />, <Source />, <Clean />, <Model />, <Train />, <Evaluate />, <Export />]

export default function StepVisual({ index }: { index: number }) {
  return <>{VISUALS[index]}</>
}
