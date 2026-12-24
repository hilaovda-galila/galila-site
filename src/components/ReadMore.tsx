import { useId, useState, type ReactNode } from 'react'

// בטלפון החלק הזה מקופל ונפתח בלחיצה, כדי לקצר את הגלילה; במחשב הוא תמיד מוצג.
// התוכן תמיד נמצא ב-HTML, ולכן גוגל קורא את כולו. about: על מה הכפתור, לקוראי מסך.
export default function ReadMore({ about, showAbout = false, children }: { about: string; showAbout?: boolean; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const id = useId()
  return (
    <>
      <div id={id} className={open ? '' : 'max-md:hidden'}>
        {children}
      </div>
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls={id} className="link cursor-pointer md:hidden">
        {open ? 'הצגה מקוצרת' : 'להמשך קריאה'}
        <span className={showAbout && !open ? '' : 'sr-only'}>: {about}</span>
      </button>
    </>
  )
}
