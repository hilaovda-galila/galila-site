import type { ReactNode } from 'react'

// הפרח של הלוגו: תשעה עיגולים צהובים על טבעת כחולה, סביב לב הפרח
const PETALS = 9
const petals = Array.from({ length: PETALS }, (_, i) => {
  const angle = (i / PETALS) * 2 * Math.PI - Math.PI / 2
  return { x: +(100 + 81 * Math.cos(angle)).toFixed(2), y: +(100 + 81 * Math.sin(angle)).toFixed(2) }
})

function Petals() {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" className="absolute inset-0 size-full">
      <circle cx="100" cy="100" r="77" fill="none" stroke="var(--color-sky)" strokeWidth="5" />
      {petals.map((p) => (
        <circle key={p.x + '-' + p.y} cx={p.x} cy={p.y} r="17.5" fill="var(--color-sun)" />
      ))}
    </svg>
  )
}

// תמונה עגולה בלב הפרח
export function FlowerPhoto({ children }: { children: ReactNode }) {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[540px]">
      <Petals />
      <div className="absolute inset-[13.5%] overflow-hidden rounded-full bg-powder ring-8 ring-cream">{children}</div>
    </div>
  )
}

// הפרח מתוך הלוגו עצמו, לקישוט
export function FlowerMark({ className = '' }: { className?: string }) {
  return <img src="/images/brand/flower.webp" alt="" width={440} height={440} decoding="async" className={className} />
}
