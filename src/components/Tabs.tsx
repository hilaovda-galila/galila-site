import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { useLocation } from 'react-router'

// רובריקות: רואים תוכן של אחת בכל פעם. כל התוכן נמצא תמיד ב-HTML, ולכן גוגל קורא את כולו.
// startClosed: הכול סגור עד שלוחצים, ולחיצה נוספת על אותה רובריקה סוגרת אותה.
// hashes: עוגנים (למשל "4" בקישור /#4) שפותחים את הרובריקה הזו.
export type Tab = { label: string; hashes?: string[]; content: ReactNode }

export default function Tabs({ tabs, label, startClosed = false, columns = 'grid-cols-2 md:grid-cols-3 lg:grid-cols-6' }: { tabs: Tab[]; label: string; startClosed?: boolean; columns?: string }) {
  const [active, setActive] = useState(startClosed ? -1 : 0)
  const buttons = useRef<(HTMLButtonElement | null)[]>([])
  const id = useId()
  const { hash } = useLocation()

  useEffect(() => {
    const index = tabs.findIndex((tab) => tab.hashes?.includes(hash.slice(1)))
    if (index >= 0) setActive(index)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hash])

  // מקלדת: חיצים עוברים בין הרובריקות (בעברית חץ שמאלה = הבאה)
  const onKeyDown = (event: KeyboardEvent) => {
    const last = tabs.length - 1
    const next = { ArrowLeft: active === last ? 0 : active + 1, ArrowRight: active <= 0 ? last : active - 1, Home: 0, End: last }[event.key]
    if (next === undefined) return
    event.preventDefault()
    setActive(next)
    buttons.current[next]?.focus()
  }

  return (
    <div>
      <div role="tablist" aria-label={label} onKeyDown={onKeyDown} className={`grid gap-2 ${columns}`}>
        {tabs.map((tab, i) => (
          <button
            key={tab.label}
            ref={(el) => {
              buttons.current[i] = el
            }}
            type="button"
            role="tab"
            id={`${id}-tab-${i}`}
            aria-controls={`${id}-panel-${i}`}
            aria-selected={i === active}
            tabIndex={i === Math.max(active, 0) ? 0 : -1}
            onClick={() => setActive(startClosed && i === active ? -1 : i)}
            className={`min-h-12 cursor-pointer rounded-full border px-3 py-2 text-[17px] leading-tight font-semibold transition-colors ${
              i === active ? 'border-brand bg-brand text-ink' : 'border-brand-soft bg-white text-ink hover:bg-powder'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {tabs.map((tab, i) => (
        <div key={tab.label} role="tabpanel" id={`${id}-panel-${i}`} aria-labelledby={`${id}-tab-${i}`} hidden={i !== active} tabIndex={0} className="pt-7 md:pt-10">
          {tab.content}
        </div>
      ))}
    </div>
  )
}
