import type { ReactNode } from 'react'

// הפרח של הלוגו: תשעה עיגולים צהובים על טבעת כחולה, סביב לב הפרח
const PETALS = 9
const petals = Array.from({ length: PETALS }, (_, i) => {
  const angle = (i / PETALS) * 2 * Math.PI - Math.PI / 2
  return { x: +(100 + 81 * Math.cos(angle)).toFixed(2), y: +(100 + 81 * Math.sin(angle)).toFixed(2) }
})

// lit: כמה עיגולים מלאים בצהוב (ברירת מחדל: כולם)
function Petals({ lit = PETALS, outline = 1.6 }: { lit?: number; outline?: number }) {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" className="absolute inset-0 size-full">
      <circle cx="100" cy="100" r="77" fill="none" stroke="var(--color-sky)" strokeWidth="5" />
      {petals.map((p, i) => (
        <circle
          key={i}
          cx={p.x}
          cy={p.y}
          r="17"
          fill={i < lit ? 'var(--color-sun)' : '#fff'}
          stroke="var(--color-ink)"
          strokeWidth={outline}
          className="transition-[fill] duration-300"
        />
      ))}
    </svg>
  )
}

// תמונה עגולה בלב הפרח
export function FlowerPhoto({ children }: { children: ReactNode }) {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[540px]">
      <Petals outline={1} />
      <div className="absolute inset-[13.5%] overflow-hidden rounded-full bg-powder ring-8 ring-cream">{children}</div>
    </div>
  )
}

// הפרח מתוך הלוגו עצמו, לקישוט
export function FlowerMark({ className = '' }: { className?: string }) {
  return <img src="/images/brand/flower.webp" alt="" width={440} height={440} decoding="async" className={className} />
}

// המילה "גלילה" בכתב של הלוגו, ומתחתיה "קבוצות חברתיות"
export function BrandName({ className = '', textClass = '' }: { className?: string; textClass?: string }) {
  return (
    <span className="flex flex-col items-center">
      <img src="/images/brand/name.webp" alt="גלילה" width={392} height={119} decoding="async" className={`h-auto ${className}`} />
      <span className={`leading-tight font-semibold whitespace-nowrap text-ink ${textClass}`}>קבוצות חברתיות</span>
    </span>
  )
}

// הפרח שנפתח בשאלון: כל תשובה ממלאת עלה, ובתשובה המסכמת נדלק התשיעי ונפתח הלב – הפרח השלם של הלוגו
export function QuizFlower({ lit, center, className = '' }: { lit: number; center?: string; className?: string }) {
  const open = lit >= PETALS
  return (
    <div aria-hidden="true" className={`relative ${className}`}>
      <div className={`absolute inset-0 transition-opacity duration-300 ${open ? 'opacity-0' : ''}`}>
        <Petals lit={lit} outline={3} />
        {center && <span className="absolute inset-0 flex items-center justify-center text-[40px] font-extrabold text-brand md:text-[50px]">{center}</span>}
      </div>
      <FlowerMark className={`absolute inset-0 size-full transition duration-500 motion-reduce:transition-none ${open ? 'scale-100 opacity-100' : 'scale-75 opacity-0'}`} />
    </div>
  )
}

// הקשת של הפתיח, בראש מקטע: הרקע של המקטע עולה לתוך המקטע שמעליו. המקטע צריך להיות relative
export function Arch({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="260 10 680 110" preserveAspectRatio="none" aria-hidden="true" className={`pointer-events-none absolute left-1/2 -translate-x-1/2 ${className}`}>
      <path d="M260 120C420 120 440 10 600 10S780 120 940 120Z" fill="currentColor" />
    </svg>
  )
}
