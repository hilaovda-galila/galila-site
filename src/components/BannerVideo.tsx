import { useEffect, useRef, useState } from 'react'
import { ENDED, PLAYING, mountPlayer, type Player } from './youtube'

// סרטון הפתיחה בראש עמוד הבית: רצועה רחבה שמתנגנת בלופ, בלי קול ובלי לחיצה
// (דפדפנים מרשים ניגון אוטומטי רק כשהסרטון מושתק). הכפתור פותח את הסרטון המלא עם קול.
export default function BannerVideo({ id, title }: { id: string; title: string }) {
  const holder = useRef<HTMLDivElement>(null)
  const [full, setFull] = useState(false)
  // תמונת הפתיחה נשארת עד שהסרטון באמת מתנגן – אם הדפדפן חוסם ניגון אוטומטי, רואים תמונה ולא מסך שחור
  const [started, setStarted] = useState(false)
  // כפתור עצירה, למי שתנועה ברקע מפריעה לו (תקן נגישות 2.2.2). בעצירה חוזרים לתמונה
  const player = useRef<Player | null>(null)
  const [paused, setPaused] = useState(false)
  const togglePause = () => {
    if (paused) player.current?.playVideo()
    else player.current?.pauseVideo()
    setPaused(!paused)
  }

  useEffect(() => {
    if (full || !holder.current) return
    // לא מפעילים למי שביקש להפחית תנועה, או בחיבור איטי / במצב חיסכון בנתונים – שם רואים רק את התמונה
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // בטלפון ובטאבלט (מסך מגע או רוחב קטן) אין סרטון רקע: נגן יוטיוב והסרטון שמתנגן בלופ מכבידים על הגלישה
    // וצורכים חבילת גלישה. רואים את התמונה, והכפתור פותח את הסרטון המלא למי שרוצה
    if (window.matchMedia('(max-width: 1023px), (pointer: coarse)').matches) return
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection
    if (connection?.saveData || ['slow-2g', '2g', '3g'].includes(connection?.effectiveType ?? '')) return

    // נגן יוטיוב שוקל כ-2MB. מורידים אותו רק כשהמבקר מתחיל לפעול בעמוד (מזיז עכבר, גולל, נוגע במסך)
    // או 6 שניות אחרי שהעמוד נטען – כך הוא לא מתחרה בטקסט ובתמונות על רוחב הפס בטעינה הראשונה.
    // מהירות הטעינה משפיעה גם על הדירוג בגוגל.
    let cancelled = false
    let started = false
    let unmount: (() => void) | undefined
    const start = () => {
      if (cancelled || started || !holder.current) return
      started = true
      cleanupTriggers()
      unmount = mountPlayer(
        holder.current,
        id,
        { autoplay: 1, mute: 1, controls: 0, playsinline: 1, rel: 0, disablekb: 1, loop: 1, playlist: id },
        {
          onReady: ({ target }) => {
            player.current = target
            target.mute()
            target.playVideo()
          },
          onStateChange: ({ target, data }) => {
            if (data === PLAYING) setStarted(true)
            if (data === ENDED) {
              target.seekTo(0, true)
              target.playVideo()
            }
          },
        },
      )
    }
    const TRIGGERS = ['pointermove', 'pointerdown', 'scroll', 'keydown', 'touchstart'] as const
    let timer: number | undefined
    const afterLoad = () => {
      timer = window.setTimeout(start, 6000)
    }
    function cleanupTriggers() {
      TRIGGERS.forEach((type) => window.removeEventListener(type, start))
      window.removeEventListener('load', afterLoad)
      window.clearTimeout(timer)
    }
    TRIGGERS.forEach((type) => window.addEventListener(type, start, { once: true, passive: true }))
    if (document.readyState === 'complete') afterLoad()
    else window.addEventListener('load', afterLoad, { once: true })
    return () => {
      cancelled = true
      cleanupTriggers()
      unmount?.()
    }
  }, [id, full])

  if (full) {
    return (
      <div className="relative aspect-video overflow-hidden bg-sand">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 size-full border-0"
        />
      </div>
    )
  }

  return (
    <div className="relative aspect-[16/6.3] max-md:[@media(max-height:600px)]:aspect-[16/5.2] overflow-hidden bg-sand md:aspect-[16/7] lg:aspect-[16/4.5]">
      {/* תמונת הפתיחה נשמרת באתר עצמו (scripts/banner-thumbnail.mjs) ונטענת בעדיפות גבוהה, כי היא התוכן הראשון שרואים */}
      <img
        src="/images/banner/intro-video-1280.jpg"
        srcSet="/images/banner/intro-video-640.jpg 640w, /images/banner/intro-video-828.jpg 828w, /images/banner/intro-video-1280.jpg 1280w"
        sizes="100vw"
        width={1280}
        height={720}
        fetchPriority="high"
        alt=""
        className="size-full object-cover object-top"
      />
      {/* הנגן בגובה מלא של 16:9 ומוצמד למעלה, כך שהרצועה חותכת רק את החלק התחתון */}
      <div
        ref={holder}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 aspect-video w-full transition-opacity duration-700 [&_iframe]:size-full ${
          started && !paused ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <button
        type="button"
        onClick={() => setFull(true)}
        className="absolute start-3 max-lg:top-3 lg:bottom-5 flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-base font-semibold text-ink shadow-md transition-transform hover:scale-105 md:start-5 md:text-base"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="size-5 text-brand" aria-hidden="true">
          <path d="M8 5v14l11-7z" />
        </svg>
        לצפייה בסרטון המלא עם קול
      </button>
      {started && (
        <button
          type="button"
          onClick={togglePause}
          className="absolute end-3 max-lg:top-3 lg:bottom-5 flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-base font-semibold text-ink shadow-md md:end-5"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="size-5 text-brand" aria-hidden="true">
            <path d={paused ? 'M8 5v14l11-7z' : 'M6 5h4v14H6zM14 5h4v14h-4z'} />
          </svg>
          {paused ? 'הפעלת הסרטון' : 'עצירת הסרטון'}
        </button>
      )}
    </div>
  )
}
