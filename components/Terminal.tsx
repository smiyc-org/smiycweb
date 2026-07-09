'use client'

import { useEffect, useRef, useState } from 'react'

type Line = {
  text: string
  kind: 'cmd' | 'ok' | 'info' | 'warn' | 'status'
  delayAfter?: number
}

const script: Line[] = [
  { text: 'smiyc init --client your-company', kind: 'cmd', delayAfter: 400 },
  { text: '✓ analysing current infrastructure…', kind: 'ok', delayAfter: 300 },
  { text: '✓ 3 cloud platforms supported: azure · aws · gcp', kind: 'ok', delayAfter: 500 },
  { text: 'smiyc plan --framework well-architected', kind: 'cmd', delayAfter: 400 },
  { text: '→ security baseline ............ applied', kind: 'info', delayAfter: 250 },
  { text: '→ identity governance .......... entra-id', kind: 'info', delayAfter: 250 },
  { text: '→ cost optimisation ............ -34% projected', kind: 'warn', delayAfter: 500 },
  { text: 'smiyc deploy --env production', kind: 'cmd', delayAfter: 600 },
  { text: '✓ 100+ projects delivered · 50+ clients served', kind: 'ok', delayAfter: 400 },
  { text: '● all systems operational', kind: 'status', delayAfter: 3200 },
]

const colors: Record<Line['kind'], string> = {
  cmd:    'text-fg',
  ok:     'text-term-green',
  info:   'text-fg-muted',
  warn:   'text-term-amber',
  status: 'text-term-green',
}

export default function Terminal() {
  const [lines, setLines] = useState<{ text: string; kind: Line['kind'] }[]>([])
  const [typing, setTyping] = useState('')
  const [started, setStarted] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const bodyRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true) },
      { threshold: 0.3 }
    )
    if (rootRef.current) observer.observe(rootRef.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!started) return
    let cancelled = false
    const timers: ReturnType<typeof setTimeout>[] = []
    const wait = (ms: number) =>
      new Promise<void>((resolve) => { timers.push(setTimeout(resolve, ms)) })

    async function run() {
      while (!cancelled) {
        setLines([])
        for (const line of script) {
          if (cancelled) return
          if (line.kind === 'cmd') {
            // type it out character by character
            for (let i = 1; i <= line.text.length; i++) {
              if (cancelled) return
              setTyping(line.text.slice(0, i))
              await wait(28)
            }
            await wait(150)
            setTyping('')
          }
          setLines((prev) => [...prev, { text: line.text, kind: line.kind }])
          await wait(line.delayAfter ?? 300)
        }
        await wait(400)
      }
    }
    run()
    return () => { cancelled = true; timers.forEach(clearTimeout) }
  }, [started])

  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight
  }, [lines, typing])

  return (
    <div
      ref={rootRef}
      className="w-full max-w-lg rounded-lg border border-line bg-ink-950 shadow-[0_0_60px_-15px_rgba(255,107,44,0.25)] overflow-hidden font-mono text-[13px] leading-relaxed"
    >
      {/* Title bar */}
      <div className="flex items-center justify-between border-b border-line bg-ink-800 px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-term-red/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-term-amber/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-term-green/80" />
        </div>
        <span className="text-fg-faint text-xs">smiyc@cloud: ~/production</span>
        <span className="flex items-center gap-1.5 text-xs text-term-green">
          <span className="led h-1.5 w-1.5 rounded-full bg-term-green" />
          live
        </span>
      </div>

      {/* Body */}
      <div ref={bodyRef} className="h-72 overflow-hidden px-4 py-4 space-y-1.5">
        {lines.map((l, i) => (
          <p key={i} className={colors[l.kind]}>
            {l.kind === 'cmd' && <span className="text-accent">$ </span>}
            {l.text}
          </p>
        ))}
        <p className="text-fg">
          <span className="text-accent">$ </span>
          {typing}
          <span className="cursor-blink inline-block w-2 h-4 translate-y-0.5 bg-accent" />
        </p>
      </div>
    </div>
  )
}
