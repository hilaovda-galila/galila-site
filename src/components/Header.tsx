import { useState } from 'react'
import { Link } from 'react-router'
import { navLinks, site } from '../config/site'
import { BrandName, FlowerMark } from './Flower'
import { MenuIcon } from './icons'

function NavItem({ href, label, className, onClick }: { href: string; label: string; className: string; onClick?: () => void }) {
  // עוגנים בעמוד הבית הם קישורים רגילים; עמודים אחרים עוברים דרך הראוטר
  return href.includes('#') ? (
    <a href={href} className={className} onClick={onClick}>
      {label}
    </a>
  ) : (
    <Link to={href} className={className} onClick={onClick}>
      {label}
    </Link>
  )
}

// לשונית: מלבן לחיץ בגובה 44 פיקסלים לפחות (נוח ללחיצה גם באצבע), עם מסגרת ברורה במיקוד מקלדת
const tabClass =
  'flex min-h-11 items-center justify-center rounded-lg px-3 py-2 text-center text-[17px] leading-tight font-medium text-ink transition-colors hover:bg-powder hover:text-brand-deep max-lg:border max-lg:border-brand-soft max-lg:bg-white'

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header id="1" className="relative z-10 border-b-2 border-white/25 bg-cream">
      <div className="mx-auto flex max-w-site items-center justify-between gap-2 px-3 py-2 md:gap-3">
        <Link to="/" aria-label={`${site.name}, קבוצות חברתיות – לעמוד הבית`} className="flex shrink-0 items-center gap-1.5 md:gap-2.5">
          {/* הלוגו לרוחב: הפרח, ולידו השם בגודל שאפשר לקרוא */}
          <FlowerMark className="size-[44px] max-[359px]:size-[34px] md:size-[64px]" />
          <BrandName className="w-[76px] max-[359px]:w-[62px] md:w-[104px]" textClass="mt-0.5 text-[10px] max-[359px]:text-[8.5px] md:text-[13.5px]" />
        </Link>

        {/* קישורים נקיים: שורה אחת במסך רחב, 4 בשורה במסך בינוני */}
        <nav className="hidden grow grid-cols-4 gap-x-1 lg:grid lg:max-w-[760px] xl:flex xl:max-w-none xl:justify-center" aria-label="ניווט ראשי">
          {navLinks.map((link) => (
            <NavItem key={link.label} {...link} className={tabClass} />
          ))}
        </nav>

        <button
          type="button"
          className="flex size-11 items-center justify-center ms-auto rounded-full bg-powder text-ink transition-colors hover:bg-brand-soft lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'סגירת תפריט' : 'פתיחת תפריט'}
          onClick={() => setOpen((v) => !v)}
        >
          <MenuIcon open={open} />
        </button>

        <a
          href="/#contact"
          // בעמוד שיש בו טופס (למשל עמודי הערים, שבהם העיר כבר מסומנת) גוללים אליו, ולא עוברים לעמוד הבית
          onClick={(event) => {
            const form = document.getElementById('contact')
            if (!form) return
            event.preventDefault()
            form.scrollIntoView()
          }}
          className="btn inline-flex min-h-11 shrink-0 items-center px-3 py-2 text-base font-extrabold md:px-6">
          ליצירת קשר
        </a>
      </div>

      {open && (
        <nav id="mobile-nav" className="absolute inset-x-0 top-full grid grid-cols-2 gap-2 bg-cream p-3 shadow-lg lg:hidden" aria-label="ניווט נייד">
          {navLinks.map((link) => (
            <NavItem key={link.label} {...link} onClick={() => setOpen(false)} className={tabClass} />
          ))}
        </nav>
      )}
    </header>
  )
}
