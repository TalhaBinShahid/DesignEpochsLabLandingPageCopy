import { ArrowClockwise, CaretRight, CheckCircle, Cloud, PencilSimple, SidebarSimple, Sparkle, Stop, WarningCircle } from '@phosphor-icons/react'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { LogoMark } from '../landing/Logo'
import { PROJECT, STAGES } from './data'
import { IconButton, Spinner } from './ui'
import type { RunStatus } from './useRun'

type Props = {
  name: string
  onRename: (name: string) => void
  status: RunStatus
  current: number
  left: boolean
  right: boolean
  onToggleLeft: () => void
  onToggleRight: () => void
  onRun: () => void
  onStop: () => void
}

function ProjectName({ name, onRename }: { name: string; onRename: (n: string) => void }) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(name)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (editing) inputRef.current?.select()
  }, [editing])

  const commit = () => {
    const next = draft.trim()
    if (next) onRename(next)
    else setDraft(name)
    setEditing(false)
  }

  if (editing) {
    return (
      <span className="ps-rename" data-value={draft || ' '}>
        <input
          ref={inputRef}
          value={draft}
          aria-label="Project name"
          maxLength={80}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={commit}
          onKeyDown={(e) => {
            if (e.key === 'Enter') commit()
            if (e.key === 'Escape') {
              setDraft(name)
              setEditing(false)
            }
          }}
        />
      </span>
    )
  }

  return (
    <button
      type="button"
      onClick={() => {
        setDraft(name)
        setEditing(true)
      }}
      className="group flex min-w-0 items-center gap-1.5 rounded-lg px-1.5 py-1 text-left transition-colors hover:bg-ink/[0.04]"
      aria-label={`Rename project, currently ${name}`}
    >
      <span className="truncate font-display text-[15.5px] font-medium tracking-[-0.02em] text-ink">{name}</span>
      <PencilSimple
        size={14}
        className="shrink-0 text-ink-3 opacity-0 transition-[opacity,translate] duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 -translate-x-1 group-hover:translate-x-0"
      />
    </button>
  )
}

function StatusPill({ status, current }: { status: RunStatus; current: number }) {
  if (status === 'running') {
    const stage = STAGES[Math.min(current, STAGES.length - 1)]
    return (
      <span key="running" className="ps-pill ps-pill-run rise-in">
        <Spinner />
        <span>
          Running<span className="hidden sm:inline"> · {stage.short}</span>
        </span>
        <span className="ps-pill-track hidden sm:block" aria-hidden="true">
          <span style={{ transform: `scaleX(${(current + 0.5) / STAGES.length})` }} />
        </span>
      </span>
    )
  }
  if (status === 'stopped') {
    return (
      <span key="stopped" className="ps-pill ps-pill-stop rise-in">
        <WarningCircle size={14} weight="fill" /> Stopped
      </span>
    )
  }
  return (
    <span key="done" className="ps-pill ps-pill-done rise-in">
      <CheckCircle size={14} weight="fill" /> Completed
    </span>
  )
}

export default function TopBar(props: Props) {
  const { name, onRename, status, current, left, right, onToggleLeft, onToggleRight, onRun, onStop } = props
  const running = status === 'running'

  return (
    <header className="ps-enter flex h-14 shrink-0 items-center gap-2 px-3 md:gap-3 md:px-4" style={{ '--d': '0ms' } as CSSProperties}>
      <a href="/" className="ps-logo tip grid size-9 shrink-0 place-items-center rounded-xl text-ink" data-tip="EpochsLab home" data-side="start">
        <LogoMark size={24} />
      </a>

      <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-0.5 text-[14px]">
        <a href="#projects" className="hidden rounded-lg px-1.5 py-1 text-ink-3 transition-colors hover:text-ink sm:block">
          Projects
        </a>
        <CaretRight size={12} className="hidden shrink-0 text-ink-3/70 sm:block" aria-hidden="true" />
        <ProjectName name={name} onRename={onRename} />
      </nav>

      <span aria-live="polite" className="shrink-0">
        <StatusPill status={status} current={current} />
      </span>

      <span className="hidden truncate font-mono text-[11.5px] text-ink-3 xl:block">
        {running ? 'Started just now' : `Finished ${PROJECT.finished} · ${PROJECT.total}`}
      </span>

      <div className="ml-auto flex shrink-0 items-center gap-1">
        <span className="mr-1.5 hidden items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[12.5px] font-medium text-ink-2 ring-1 ring-line md:flex">
          <Cloud size={14} weight="duotone" className="text-accent" />
          {PROJECT.compute}
          <span className={`size-1.5 rounded-full ${running ? 'bg-accent' : 'bg-ink-3/50'}`} aria-hidden="true" />
          <span className="sr-only">{running ? 'busy' : 'idle'}</span>
        </span>
        <IconButton label={left ? 'Hide files' : 'Show files'} kbd="[" active={left} onClick={onToggleLeft}>
          <SidebarSimple size={18} />
        </IconButton>
        <IconButton label={right ? 'Hide agent' : 'Show agent'} kbd="]" active={right} onClick={onToggleRight}>
          <SidebarSimple size={18} className="-scale-x-100" />
        </IconButton>
        {running ? (
          <button type="button" onClick={onStop} className="ps-btn ps-btn-light ml-1.5">
            <Stop size={15} weight="fill" className="text-[#e5484d]" />
            <span>Stop</span>
          </button>
        ) : (
          <button type="button" onClick={onRun} className="ps-btn ps-btn-primary ps-run ml-1.5">
            <ArrowClockwise size={16} weight="bold" className="ps-run-icon" />
            <span>Run again</span>
            <Sparkle size={10} weight="fill" className="ps-run-spark" aria-hidden="true" />
          </button>
        )}
      </div>
    </header>
  )
}
