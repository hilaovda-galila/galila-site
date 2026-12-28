import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useLocation } from 'react-router'
import { Link } from 'react-router'
import { areas, paths, site, whatsappLink } from '../config/site'
import { fitQuiz } from '../content/fitQuizMeta'
import Contact from './Contact'
import { BrandName } from './Flower'
import Header from './Header'
import { WhatsAppIcon } from './icons'

type Props = {
  title: string
  children: ReactNode
  contactIntro?: string
  // האזור שמסומן מראש בטופס (בעמודי הערים)
  contactArea?: string
  contact?: boolean
  // בשאלון, בטלפון: כפתור הוואטסאפ הצף מסתיר תשובות, ויש שם קישורי וואטסאפ בסוף
  floatOnPhone?: boolean
}

export default function Layout({ title, children, contactIntro, contactArea, contact = true, floatOnPhone = true }: Props) {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    document.title = title
  }, [title])

  // בעמוד הבית, בטלפון עם מסך נמוך: כפתור הוואטסאפ מופיע רק אחרי הפתיח, כדי שלא יכסה את מספרי הטלפון
  const [atTop, setAtTop] = useState(true)
  useEffect(() => {
    const update = () => setAtTop(window.scrollY < 200)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [pathname])

  const shownPath = useRef('')
  // מעבר בין עמודים: גלילה לראש העמוד, או אל העוגן אם יש
  useEffect(() => {
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null
    const arriving = shownPath.current !== pathname
    shownPath.current = pathname
    if (!target) {
      window.scrollTo(0, 0)
      return
    }
    // בכניסה לעמוד קופצים מיד: גלילה מונפשת נקטעת לפעמים בזמן הטעינה, והמבקר נשאר בראש העמוד
    target.scrollIntoView(arriving ? { behavior: 'instant' } : undefined)
    if (!arriving) return
    // הגופן והתמונות שנטענים משנים גבהים: שומרים על היישור בשניות הראשונות, ומפסיקים ברגע שהמבקר נוגע בעמוד
    const align = new ResizeObserver(() => target.scrollIntoView({ behavior: 'instant' }))
    const touches = ['wheel', 'touchstart', 'pointerdown', 'keydown']
    const stop = () => {
      align.disconnect()
      clearTimeout(timer)
      touches.forEach((name) => window.removeEventListener(name, stop))
    }
    const timer = window.setTimeout(stop, 4000)
    touches.forEach((name) => window.addEventListener(name, stop, { passive: true }))
    align.observe(document.body)
    return stop
  }, [pathname, hash])

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-[3px] focus:bg-white focus:px-5 focus:py-2 focus:shadow-lg"
      >
        דילוג לתוכן הראשי
      </a>
      <Header />
      <main id="main">{children}</main>
      {contact && <Contact intro={contactIntro} defaultArea={contactArea} />}

      {/* בטלפון נשארת רק שורת הזכויות: הלקוחה ביקשה להוריד את השאר, כי הוא חוזר על מה שכבר בעמוד (24.12.2026) */}
      {/* פוטר: הקבוצות בכל עיר (שם, כתובת, יום) וקישורים לעמודים המרכזיים – עוזר גם לגוגל להבין את מבנה האתר */}
      <footer className="bg-brand px-5 py-3 text-ink md:py-10">
        <div className="mb-8 max-md:hidden">
          <BrandName className="w-[150px]" textClass="mt-1 text-[19px]" />
        </div>
        <div className="mx-auto grid max-w-[1100px] gap-8 text-center max-md:hidden md:grid-cols-3 md:text-start [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center [&_a]:underline-offset-2 [&_a:hover]:underline">
          <div>
            <p className="text-lg font-extrabold">הקבוצות שלנו</p>
            <ul className="mt-1 space-y-3">
              {areas.map((area) => (
                <li key={area.name}>
                  <Link to={area.page}>
                    קבוצה חברתית ב{area.name} – {area.place}, {area.address.split(',')[0]} · {area.groups[0].day}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <nav aria-label="קישורים בתחתית העמוד">
            <p className="text-lg font-extrabold">להורים</p>
            <ul className="mt-1">
              {[
                ['/מיומנויות-חברתיות-לילדים-על-הרצף/', 'מיומנויות חברתיות לילדים על הרצף'],
                [fitQuiz.path, 'האם קבוצה מתאימה לילד שלי? שאלון להורים'],
                ['/הצוות-שלנו/', 'הצוות שלנו'],
                [paths.cases, 'תיאורי מקרה'],
                [paths.blog, 'בלוג'],
                ...(site.leadsEndpoint ? [[paths.downloads, 'חומרים להורדה בחינם']] : []),
                [paths.guides, 'קורסים מקוונים'],
              ].map(([to, label]) => (
                <li key={to}>
                  <Link to={to}>{label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="text-lg font-extrabold">מתקשרים אלינו</p>
            <ul className="mt-1">
              {site.phones.map((phone) => (
                <li key={phone.href}>
                  <a href={phone.href} className="gap-1.5">
                    {phone.short}, {phone.role}: <span dir="ltr" className="font-semibold whitespace-nowrap">{phone.display}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="text-center text-sm max-md:ps-0 max-md:pe-16 md:mt-8">© {new Date().getFullYear()} {site.name} – קבוצות חברתיות. כל הזכויות שמורות. <Link to={paths.privacy} className="whitespace-nowrap underline underline-offset-2">מדיניות פרטיות</Link></p>
      </footer>

      <a
        href={whatsappLink('שלום, הגעתי מהאתר של גלילה ואשמח לשמוע על הקבוצות.')}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="צ'אט בוואטסאפ"
        className={`fixed end-5 bottom-[15px] z-30 rounded-full bg-whatsapp p-3 text-white shadow-md transition-transform hover:scale-110 md:end-[30px] md:bottom-[45px] ${floatOnPhone ? '' : 'max-md:hidden'} ${pathname === '/' && atTop ? 'max-md:[@media(max-height:660px)]:invisible' : ''}`}
      >
        <WhatsAppIcon className="size-8 md:size-[42px]" />
      </a>
    </>
  )
}
