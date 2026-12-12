import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'
import AgentPanel from './AgentPanel'
import { DEFAULT_REPLY, LOGS, PROJECT, STAGE_EVENTS, STAGES, SUGGESTIONS, THREAD, type LogLine, type ThreadItem } from './data'
import FilesPanel from './FilesPanel'
import Notebook from './Notebook'
import TopBar from './TopBar'
import { nowStamp, nowTime, useMediaQuery } from './ui'
import useRun from './useRun'

let uid = 0
const id = () => `n${++uid}`

export default function ProjectScreen() {
  const desktop = useMediaQuery('(min-width: 1024px)')
  const [left, setLeft] = useState(() => window.matchMedia('(min-width: 1280px)').matches)
  const [right, setRight] = useState(() => window.matchMedia('(min-width: 1024px)').matches)
  const [name, setName] = useState(PROJECT.name)
  const [thread, setThread] = useState<ThreadItem[]>(THREAD)
  const [logs, setLogs] = useState<LogLine[]>(LOGS)
  const [logsOpen, setLogsOpen] = useState(false)
  const runCount = useRef(1)
  const replyTimer = useRef(0)

  const log = (level: LogLine['level'], text: string) => setLogs((l) => [...l, { t: nowStamp(), level, text }])
  const post = (...items: ThreadItem[]) => setThread((t) => [...t.filter((i) => i.kind !== 'typing'), ...items])

  const run = useRun({
    onStart: () => {
      runCount.current += 1
      post(
        { id: id(), kind: 'divider', label: `Run ${runCount.current} · ${nowTime()}` },
        { id: id(), kind: 'agent', text: `Re-running all ${STAGES.length} stages on ${PROJECT.compute}. I'll reuse your model approval.` },
      )
      log('info', `Run ${runCount.current} requested on ${PROJECT.compute}`)
      log('info', `Stage 1/${STAGES.length} ${STAGES[0].title.toLowerCase()}`)
    },
    onStageDone: (i) => {
      post({ id: id(), kind: 'event', stage: i, time: nowTime(), ...STAGE_EVENTS[i] })
      log('ok', STAGE_EVENTS[i].detail)
      if (i + 1 < STAGES.length) log('info', `Stage ${i + 2}/${STAGES.length} ${STAGES[i + 1].title.toLowerCase()}`)
    },
    onFinish: () => {
      post({ id: id(), kind: 'agent', text: 'All done. The new bundle replaced the previous one and passed the smoke test again.' })
      log('ok', 'Pipeline complete')
    },
    onStop: (i) => {
      const stage = STAGES[Math.min(i, STAGES.length - 1)]
      post({ id: id(), kind: 'agent', text: `Stopped during ${stage.title.toLowerCase()}. Results from earlier stages are still saved.` })
      log('warn', `Run stopped by you during ${stage.title.toLowerCase()}`)
    },
  })

  const onSend = useCallback((text: string) => {
    setThread((t) => [...t, { id: id(), kind: 'user', text, time: nowTime() }, { id: 'typing', kind: 'typing' }])
    const reply = SUGGESTIONS.find((s) => s.label === text)?.reply ?? DEFAULT_REPLY
    window.clearTimeout(replyTimer.current)
    replyTimer.current = window.setTimeout(() => {
      setThread((t) => [...t.filter((i) => i.kind !== 'typing'), { id: id(), kind: 'agent', text: reply }])
    }, 1100 + Math.min(1400, reply.length * 6))
  }, [])

  useEffect(() => () => window.clearTimeout(replyTimer.current), [])

  // On small screens the side panels are overlays, so only one is open at a time.
  const toggleLeft = useCallback(() => {
    setLeft((v) => !v)
    if (!desktop) setRight(false)
  }, [desktop])
  const toggleRight = useCallback(() => {
    setRight((v) => !v)
    if (!desktop) setLeft(false)
  }, [desktop])

  useEffect(() => {
    if (!desktop) {
      setLeft(false)
      setRight(false)
    }
  }, [desktop])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target instanceof Element ? e.target : null
      if (target?.closest('input, textarea, select, [contenteditable]') || e.metaKey || e.ctrlKey || e.altKey) return
      if (e.key === '[') toggleLeft()
      else if (e.key === ']') toggleRight()
      else if (e.key.toLowerCase() === 'l') setLogsOpen((o) => !o)
      else if (e.key === 'Escape' && !desktop) {
        setLeft(false)
        setRight(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [toggleLeft, toggleRight, desktop])

  useEffect(() => {
    document.title = `${name} · EpochsLab`
  }, [name])

  const running = run.status === 'running'

  return (
    <div className="ps flex h-dvh flex-col overflow-hidden bg-subtle text-ink">
      <TopBar
        name={name}
        onRename={setName}
        status={run.status}
        current={run.current}
        states={run.states}
        left={left}
        right={right}
        onToggleLeft={toggleLeft}
        onToggleRight={toggleRight}
        onRun={run.start}
        onStop={run.stop}
      />

      <div
        className="ps-grid relative min-h-0 flex-1 px-2 pb-2"
        style={{ '--ps-l': left && desktop ? '296px' : '0px', '--ps-r': right && desktop ? '412px' : '0px' } as CSSProperties}
      >
        <aside className="ps-side ps-left ps-enter" data-open={left} inert={!left} aria-label="Project files" style={{ '--d': '60ms' } as CSSProperties}>
          <div className="ps-side-inner">
            <FilesPanel running={running} />
          </div>
        </aside>

        <main className="ps-enter min-w-0" style={{ '--d': '120ms' } as CSSProperties}>
          <Notebook
            states={run.states}
            status={run.status}
            current={run.current}
            logs={logs}
            logsOpen={logsOpen}
            onToggleLogs={() => setLogsOpen((o) => !o)}
          />
        </main>

        <aside className="ps-side ps-right ps-enter" data-open={right} inert={!right} aria-label="Agent" style={{ '--d': '180ms' } as CSSProperties}>
          <div className="ps-side-inner">
            <AgentPanel thread={thread} status={run.status} onSend={onSend} />
          </div>
        </aside>

        {!desktop && (
          <button
            type="button"
            aria-label="Close panel"
            className={`ps-scrim ${left || right ? 'is-on' : ''}`}
            tabIndex={left || right ? 0 : -1}
            onClick={() => {
              setLeft(false)
              setRight(false)
            }}
          />
        )}
      </div>
    </div>
  )
}
