import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { paths } from '../config/site'
import { firstQuestion as first, fitQuiz, QUESTION_COUNT } from '../content/fitQuizMeta'
import { FlowerMark } from './Flower'

// השאלון שקופץ בכניסה לאתר (לבקשת הלקוחה, 21.12.2026): השאלה הראשונה כבר כאן, ולחיצה על גיל ממשיכה לשאלה השנייה
// בעמוד השאלון. זו חלונית קטנה בתחתית ולא חלון שמכסה את העמוד: אפשר להמשיך לקרוא גם בלי לסגור,
// וגוגל מוריד בדירוג אתרים שחלון קופץ מסתיר בהם את התוכן בטלפון.
const KEY = 'galila-quiz-popup'
const DAYS = 30
const DELAY = 2500
// בטלפון החלונית מכסה חצי מסך, ולכן היא מחכה עד שההורה גולל מתחת לפתיח (הלקוחה, 24.12.2026: בכניסה רואים את כל הפתיח)
const PHONE = '(max-width: 767px)'
const pastOpening = () => !window.matchMedia(PHONE).matches || window.scrollY > window.innerHeight * 0.6
// עמודים שבהם ההורה כבר באמצע פעולה אחרת
const quiet: string[] = [fitQuiz.path, paths.downloads, paths.guides, paths.courses, paths.myCourses]

// מי שהגיע לטופס יצירת הקשר לא צריך שאלון מעליו
function atForm() {
  const form = document.getElementById('contact')?.getBoundingClientRect()
  return !!form && form.top < window.innerHeight && form.bottom > 0
}

function seenLately() {
  try {
    return Date.now() - Number(localStorage.getItem(KEY) ?? 0) < DAYS * 24 * 60 * 60 * 1000
  } catch {
    return false
  }
}

function remember() {
  try {
    localStorage.setItem(KEY, String(Date.now()))
  } catch {
    // דפדפן שחוסם שמירה: החלונית פשוט תופיע שוב בביקור הבא
  }
}

export default function QuizPopup() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [closed, setClosed] = useState(false)
  let path = pathname
  try {
    path = decodeURIComponent(pathname)
  } catch {
    // כתובת עם קידוד שגוי
  }
  const here = !quiet.includes(path.endsWith('/') ? path : `${path}/`)

  useEffect(() => {
    // מי שכבר הגיע לשאלון בעצמו לא צריך הזמנה
    if (path.startsWith(fitQuiz.path.slice(0, -1))) {
      remember()
      setClosed(true)
    }
  }, [path])

  useEffect(() => {
    if (closed || !here || seenLately()) return
    let timer = 0
    const show = () => {
      // לא קופצים באמצע מילוי טופס
      if (document.activeElement?.matches('input, textarea, select')) timer = window.setTimeout(show, DELAY)
      else if (pastOpening() && !atForm()) {
        window.removeEventListener('scroll', onScroll)
        setOpen(true)
      }
    }
    // בודקים רק כשהגלילה נעצרת, כדי שהחלונית לא תקפוץ מתחת לאצבע או בדרך לטופס
    const onScroll = () => {
      clearTimeout(timer)
      timer = window.setTimeout(show, 400)
    }
    timer = window.setTimeout(() => {
      window.addEventListener('scroll', onScroll, { passive: true })
      show()
    }, DELAY)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('scroll', onScroll)
    }
  }, [closed, here])

  const close = () => {
    remember()
    setClosed(true)
  }
  const visible = open && !closed && here

  useEffect(() => {
    if (!visible) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      remember()
      setClosed(true)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [visible])

  if (!visible) return null

  return (
    <div
      role="dialog"
      aria-labelledby="quiz-popup-title"
      className="fixed inset-x-3 bottom-3 z-40 max-h-[calc(100dvh-1.5rem)] overflow-y-auto overscroll-contain rounded-2xl border-2 border-brand bg-white p-5 pb-2 text-center max-[359px]:p-3 max-[359px]:pb-1 shadow-[0_8px_40px_rgba(29,30,28,0.25)] transition duration-300 motion-safe:starting:translate-y-8 motion-safe:starting:opacity-0 md:inset-x-auto md:start-6 md:bottom-6 md:w-[320px]"
    >
      <button type="button" onClick={close} aria-label="סגירת השאלון" className="absolute end-1 top-1 flex size-11 cursor-pointer items-center justify-center rounded-full text-[28px] leading-none text-ink hover:bg-powder">
        <span aria-hidden="true">×</span>
      </button>
      <FlowerMark className="mx-auto size-12 max-md:hidden [@media(max-height:600px)]:hidden" />
      <p id="quiz-popup-title" className="px-8 text-[21px] max-[359px]:text-[18px] leading-tight font-extrabold text-brand-deep md:mt-2 md:px-2 md:text-[23px]">
        {fitQuiz.title}
      </p>
      <p className="mt-1 text-base text-ink/75">שאלה 1 מתוך {QUESTION_COUNT}</p>
      <p id="quiz-popup-q" className="mt-1 leading-snug font-semibold">
        {first.q}
      </p>
      <div role="group" aria-labelledby="quiz-popup-q" className="mt-3 grid grid-cols-2 gap-2">
        {first.options.map((option) => (
          <button
            key={option.id}
            type="button"
            onClick={() => {
              close()
              navigate(fitQuiz.path, { state: { age: option.id } })
            }}
            className="min-h-12 cursor-pointer rounded-xl border border-brand-deep bg-white px-1 py-2 text-[16px] font-semibold transition-colors hover:bg-powder"
          >
            {/* טווח גילאים נקרא משמאל לימין: 4–6 ולא 6–4 */}
            <bdi dir={/^\d/.test(option.label) ? 'ltr' : 'rtl'}>{option.label}</bdi>
          </button>
        ))}
      </div>
      <button type="button" onClick={close} className="link mt-1 cursor-pointer">
        לא עכשיו, להמשיך לקרוא באתר
      </button>
    </div>
  )
}
