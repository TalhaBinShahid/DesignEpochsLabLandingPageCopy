import {
  ArrowUp,
  Broom,
  ChartLine,
  ChatCenteredText,
  ChatsCircle,
  Check,
  CircleNotch,
  Cpu,
  Cube,
  Database,
  Lightning,
  Notebook,
  Package,
  PencilSimpleLine,
  SealCheck,
  Sparkle,
} from '@phosphor-icons/react'
import { useEffect, useState, type ReactNode } from 'react'
import useInView from './useInView'
import useReducedMotion from './useReducedMotion'

/* ---------- Example notebook content ---------- */

type Kind = 'kw' | 'fn' | 'str' | 'num' | 'var' | 'pun'
type Token = [string, Kind]

const TONE: Record<Kind, string> = {
  kw: 'text-[#8b5cf6]',
  fn: 'text-accent',
  str: 'text-[#0f9f6e]',
  num: 'text-[#d97706]',
  var: 'text-ink',
  pun: 'text-ink-3',
}

const LOAD: Token[][] = [
  [['import ', 'kw'], ['pandas ', 'var'], ['as ', 'kw'], ['pd', 'var']],
  [['df ', 'var'], ['= ', 'pun'], ['pd', 'var'], ['.', 'pun'], ['read_csv', 'fn'], ['(', 'pun'], ['"telco_churn.csv"', 'str'], [')', 'pun']],
  [['df', 'var'], ['.', 'pun'], ['shape', 'var']],
]

const CLEAN: Token[][] = [
  [
    ['df', 'var'],
    ['[', 'pun'],
    ['"TotalCharges"', 'str'],
    ['] = ', 'pun'],
    ['pd', 'var'],
    ['.', 'pun'],
    ['to_numeric', 'fn'],
    ['(', 'pun'],
    ['df', 'var'],
    ['[', 'pun'],
    ['"TotalCharges"', 'str'],
    ['], ', 'pun'],
    ['errors', 'var'],
    ['=', 'pun'],
    ['"coerce"', 'str'],
    [')', 'pun'],
  ],
  [
    ['df ', 'var'],
    ['= ', 'pun'],
    ['df', 'var'],
    ['.', 'pun'],
    ['drop', 'fn'],
    ['(', 'pun'],
    ['columns', 'var'],
    ['=[', 'pun'],
    ['"customerID"', 'str'],
    ['])', 'pun'],
    ['.', 'pun'],
    ['dropna', 'fn'],
    ['()', 'pun'],
  ],
]

const TRAIN: Token[][] = [
  [['model ', 'var'], ['= ', 'pun'], ['GradientBoostingClassifier', 'fn'], ['()', 'pun']],
  [['model', 'var'], ['.', 'pun'], ['fit', 'fn'], ['(', 'pun'], ['X_train', 'var'], [', ', 'pun'], ['y_train', 'var'], [')', 'pun']],
]

const IMPORTANCE = [
  { name: 'Contract', value: 0.92 },
  { name: 'tenure', value: 0.64 },
  { name: 'MonthlyCharges', value: 0.41 },
  { name: 'TotalCharges', value: 0.24 },
]

const CLEAN_LENGTH = CLEAN.flat().reduce((sum, [text]) => sum + text.length, 0)
const QUESTION = 'Why drop customerID?'
const ANSWER = 'It is a unique ID for each row, so it adds no signal and can leak identity into the model.'

const PIPELINE = [
  { icon: ChatCenteredText, label: 'Describe' },
  { icon: Database, label: 'Source' },
  { icon: Broom, label: 'Clean' },
  { icon: Cube, label: 'Model' },
  { icon: Lightning, label: 'Train' },
  { icon: ChartLine, label: 'Evaluate' },
  { icon: Package, label: 'Export' },
]

/* Phases: 0 idle, 1 typing clean, 2 running clean, 3 clean done, 4 training, 5 trained + approval,
   6 question, 7 answering, 8 approved (hold). */
const HOLD: Record<number, number> = { 0: 1100, 2: 900, 3: 700, 4: 1500, 5: 1100, 6: 900, 8: 5200 }
const FINAL = 8

function Code({ lines, limit }: { lines: Token[][]; limit?: number }) {
  let remaining = limit ?? Number.POSITIVE_INFINITY
  return (
    <pre className="overflow-hidden px-4 py-3 font-mono text-[11.5px] leading-[1.75] whitespace-pre xl:text-[12.5px]">
      {lines.map((line, li) => {
        if (remaining <= 0) return null
        const parts = line.map(([text, kind], ti) => {
          if (remaining <= 0) return null
          const shown = text.slice(0, remaining)
          remaining -= text.length
          return (
            <span key={ti} className={TONE[kind]}>
              {shown}
            </span>
          )
        })
        return (
          <div key={li} className="flex">
            <span className="mr-4 w-4 shrink-0 text-right text-ink-3/70 select-none">{li + 1}</span>
            <span className="min-w-0 truncate">
              {parts}
              {limit !== undefined && remaining <= 0 && remaining > -line.reduce((s, [t]) => s + t.length, 0) && (
                <span className="caret" />
              )}
            </span>
          </div>
        )
      })}
    </pre>
  )
}

type CellProps = {
  n: number
  author: 'Agent' | 'You'
  status: 'done' | 'running' | 'typing'
  time?: string
  active?: boolean
  shown?: boolean
  children: ReactNode
  output?: ReactNode
}

function Cell({ n, author, status, time, active = false, shown = true, children, output }: CellProps) {
  return (
    <div
      className={`overflow-hidden rounded-xl bg-white ring-1 transition-all duration-700 ease-expo ${
        active ? 'ring-accent/35 shadow-[0_10px_30px_-14px_rgb(48_72_255/0.45)]' : 'ring-line'
      } ${shown ? 'translate-y-0 opacity-100' : 'pointer-events-none h-0 translate-y-3 opacity-0 ring-0'}`}
    >
      <div className="flex items-center gap-2 border-b border-line px-3 py-1.5 text-[11px]">
        <span className="font-mono text-ink-3">[{n}]</span>
        <span
          className={`flex items-center gap-1 rounded-md px-1.5 py-0.5 font-medium ${
            author === 'Agent' ? 'bg-accent-soft text-accent' : 'bg-subtle text-ink-2'
          }`}
        >
          {author === 'Agent' ? <Sparkle size={10} weight="fill" /> : <PencilSimpleLine size={10} weight="bold" />}
          {author}
        </span>
        <span className="ml-auto flex items-center gap-1.5 text-ink-3">
          {status === 'done' && (
            <>
              <Check size={11} weight="bold" className="text-[#0f9f6e]" /> {time}
            </>
          )}
          {status === 'running' && (
            <>
              <CircleNotch size={11} weight="bold" className="animate-spin text-accent" /> Running
            </>
          )}
          {status === 'typing' && <span className="text-accent">Writing</span>}
        </span>
      </div>
      {children}
      {output && <div className="border-t border-line bg-subtle/70 px-4 py-2.5">{output}</div>}
    </div>
  )
}

export default function NotebookDemo() {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.3 })
  const reduced = useReducedMotion()
  const [phase, setPhase] = useState(0)
  const [typed, setTyped] = useState(0)
  const [answered, setAnswered] = useState(0)

  useEffect(() => {
    if (!reduced) return
    setPhase(FINAL)
    setTyped(CLEAN_LENGTH)
    setAnswered(ANSWER.length)
  }, [reduced])

  useEffect(() => {
    if (!inView || reduced) return
    let timer: number
    if (phase === 1) {
      if (typed < CLEAN_LENGTH) timer = window.setTimeout(() => setTyped((t) => Math.min(CLEAN_LENGTH, t + 2)), 22)
      else timer = window.setTimeout(() => setPhase(2), 250)
    } else if (phase === 7) {
      if (answered < ANSWER.length) timer = window.setTimeout(() => setAnswered((a) => Math.min(ANSWER.length, a + 2)), 24)
      else timer = window.setTimeout(() => setPhase(8), 900)
    } else if (phase === FINAL) {
      timer = window.setTimeout(() => {
        setTyped(0)
        setAnswered(0)
        setPhase(0)
      }, HOLD[FINAL])
    } else {
      timer = window.setTimeout(() => setPhase((p) => p + 1), HOLD[phase] ?? 800)
    }
    return () => window.clearTimeout(timer)
  }, [phase, typed, answered, inView, reduced])

  const stepIndex = phase < 3 ? 2 : phase === 3 ? 3 : phase < FINAL ? 4 : 5
  const kernelBusy = phase >= 1 && phase <= 4

  return (
    <div
      ref={ref}
      role="img"
      aria-label="Example notebook: an agent writes and runs a cleaning cell, trains a gradient boosting model, waits for approval, and the copilot explains why customerID was dropped."
      className="overflow-hidden rounded-[22px] bg-white text-left ring-1 ring-line"
    >
      <div aria-hidden="true">
        {/* Window bar */}
        <div className="flex items-center gap-3 border-b border-line bg-subtle/60 px-4 py-2.5">
          <span className="hidden gap-1.5 sm:flex">
            <span className="size-2.5 rounded-full bg-mist" />
            <span className="size-2.5 rounded-full bg-mist" />
            <span className="size-2.5 rounded-full bg-mist" />
          </span>
          <span className="flex items-center gap-2 rounded-lg bg-white px-2.5 py-1 text-[12px] font-medium text-ink shadow-[0_1px_2px_rgb(16_24_40/0.06)] ring-1 ring-line">
            <Notebook size={14} weight="duotone" className="text-accent" />
            churn_prediction.ipynb
          </span>
          <span className="ml-auto flex items-center gap-2 text-[12px] text-ink-2">
            <span className="hidden items-center gap-1.5 rounded-lg bg-white px-2.5 py-1 ring-1 ring-line sm:flex">
              <Cpu size={13} weight="duotone" className="text-accent" /> Kaggle GPU
            </span>
            <span className="flex items-center gap-1.5 rounded-lg bg-white px-2.5 py-1 ring-1 ring-line">
              {kernelBusy ? <span className="live-dot" /> : <span className="size-[7px] rounded-full bg-[#0f9f6e]" />}
              {kernelBusy ? 'Busy' : 'Idle'}
            </span>
          </span>
        </div>

        <div className="grid h-[460px] md:h-[540px] md:grid-cols-[190px_1fr] lg:h-[600px] lg:grid-cols-[200px_1fr_270px] xl:h-[640px] xl:grid-cols-[220px_1fr_300px]">
          {/* Pipeline sidebar */}
          <aside className="hidden flex-col border-r border-line bg-subtle/40 p-3 md:flex">
            <p className="px-2 pt-1 pb-2 font-mono text-[10px] tracking-[0.08em] text-ink-3 uppercase">Pipeline</p>
            <ul className="space-y-0.5">
              {PIPELINE.map((step, i) => {
                const Icon = step.icon
                const done = i < stepIndex
                const current = i === stepIndex
                return (
                  <li
                    key={step.label}
                    className={`flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-[12.5px] transition-colors duration-500 ${
                      current ? 'bg-white font-medium text-ink shadow-[0_1px_2px_rgb(16_24_40/0.06)] ring-1 ring-line' : done ? 'text-ink-2' : 'text-ink-3'
                    }`}
                  >
                    <span
                      className={`grid size-6 place-items-center rounded-md transition-colors duration-500 ${
                        current ? 'bg-accent text-white' : done ? 'bg-accent-soft text-accent' : 'bg-white text-ink-3 ring-1 ring-line'
                      }`}
                    >
                      <Icon size={13} weight="duotone" />
                    </span>
                    {step.label}
                    {done && <Check size={12} weight="bold" className="ml-auto text-accent" />}
                    {current && <CircleNotch size={12} weight="bold" className="ml-auto animate-spin text-accent" />}
                  </li>
                )
              })}
            </ul>

            <div
              className={`mt-auto rounded-xl bg-white p-3 ring-1 transition-all duration-700 ease-expo ${
                phase >= 5 ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
              } ${phase >= FINAL ? 'ring-accent/30' : 'ring-line'}`}
            >
              <p className="flex items-center gap-1.5 text-[11px] font-medium text-ink-3">
                <SealCheck size={13} weight="fill" className="text-accent" /> Approval needed
              </p>
              <p className="mt-1.5 text-[13px] font-medium text-ink">Training run, cell [3]</p>
              <div className="mt-3 flex gap-1.5">
                <span
                  className={`flex flex-1 items-center justify-center gap-1 rounded-lg py-1.5 text-[11.5px] font-medium transition-colors duration-500 ${
                    phase >= FINAL ? 'bg-accent text-white' : 'bg-ink text-white'
                  }`}
                >
                  {phase >= FINAL ? (
                    <>
                      <Check size={11} weight="bold" /> Approved
                    </>
                  ) : (
                    'Approve'
                  )}
                </span>
                <span className="flex-1 rounded-lg bg-subtle py-1.5 text-center text-[11.5px] font-medium text-ink-2 ring-1 ring-line">
                  Revise
                </span>
              </div>
            </div>
          </aside>

          {/* Cells */}
          <div className="relative overflow-hidden bg-[linear-gradient(to_bottom,white,var(--color-subtle))]">
            <div className="space-y-3 p-4 md:p-5">
              <div className="px-1">
                <p className="font-display text-[19px] font-medium tracking-[-0.025em] text-ink">Churn prediction</p>
                <p className="mt-0.5 text-[12.5px] text-ink-2">Predict which customers will churn next quarter.</p>
              </div>

              <Cell n={1} author="Agent" status="done" time="0.4s" output={<p className="font-mono text-[12px] text-ink-2">(7043, 21)</p>}>
                <Code lines={LOAD} />
              </Cell>

              <Cell
                n={2}
                author="Agent"
                status={phase <= 1 ? 'typing' : phase === 2 ? 'running' : 'done'}
                time="0.6s"
                active={phase >= 1 && phase <= 2}
                shown={phase >= 1}
                output={
                  phase >= 3 ? (
                    <p className="rise-in font-mono text-[12px] text-ink-2">
                      Cleaned <span className="text-ink">7,032 rows</span>, <span className="text-ink">20 columns</span>
                    </p>
                  ) : undefined
                }
              >
                <Code lines={CLEAN} limit={phase <= 1 ? typed : undefined} />
              </Cell>

              <Cell
                n={3}
                author="Agent"
                status={phase === 4 ? 'running' : 'done'}
                time="38.2s"
                active={phase === 4}
                shown={phase >= 4}
                output={
                  phase === 4 ? (
                    <div className="flex items-center gap-3 font-mono text-[11.5px] text-ink-2">
                      Training
                      <span className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-mist">
                        <span className="nb-progress absolute inset-y-0 left-0 rounded-full bg-accent" />
                      </span>
                    </div>
                  ) : phase >= 5 ? (
                    <div className="space-y-1.5">
                      <p className="font-mono text-[10.5px] tracking-[0.06em] text-ink-3 uppercase">Feature importance</p>
                      {IMPORTANCE.map((f, i) => (
                        <div key={f.name} className="grid grid-cols-[7.5rem_1fr] items-center gap-3 font-mono text-[11.5px] text-ink-2">
                          <span className="truncate">{f.name}</span>
                          <span className="h-2 overflow-hidden rounded-full bg-white ring-1 ring-line">
                            <span
                              className="nb-bar block h-full rounded-full bg-accent"
                              style={{ width: `${f.value * 100}%`, animationDelay: `${i * 90}ms`, opacity: 1 - i * 0.18 }}
                            />
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : undefined
                }
              >
                <Code lines={TRAIN} />
              </Cell>
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-subtle to-transparent" />
          </div>

          {/* Copilot */}
          <aside className="hidden flex-col border-l border-line bg-white lg:flex">
            <div className="flex items-center gap-2 border-b border-line px-4 py-3 text-[13px] font-medium text-ink">
              <ChatsCircle size={16} weight="duotone" className="text-accent" />
              Copilot
              <span className="ml-auto rounded-full bg-accent-soft px-2 py-0.5 text-[10.5px] font-medium text-accent">Pro</span>
            </div>
            <div className="flex flex-1 flex-col justify-end gap-2.5 p-4">
              <p
                className={`ml-auto w-fit max-w-[90%] rounded-2xl rounded-br-md bg-ink px-3.5 py-2 text-[12.5px] text-white transition-all duration-700 ease-expo ${
                  phase >= 6 ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
                }`}
              >
                {QUESTION}
              </p>
              <div
                className={`w-fit max-w-[95%] rounded-2xl rounded-bl-md bg-subtle px-3.5 py-2.5 text-[12.5px] leading-[1.5] text-ink ring-1 ring-line transition-all duration-700 ease-expo ${
                  phase >= 7 ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
                }`}
              >
                <p className="mb-1 flex items-center gap-1.5 text-[11px] font-medium text-accent">
                  <Sparkle size={11} weight="fill" /> Copilot on cell [2]
                </p>
                {ANSWER.slice(0, answered)}
                {phase === 7 && answered < ANSWER.length && <span className="caret" />}
              </div>
            </div>
            <div className="m-3 mt-0 flex items-center gap-2 rounded-xl bg-subtle px-3 py-2 text-[12px] text-ink-3 ring-1 ring-line">
              Ask about any cell
              <span className="ml-auto grid size-6 place-items-center rounded-md bg-ink text-white">
                <ArrowUp size={12} weight="bold" />
              </span>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
