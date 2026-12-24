import { inject } from '@vercel/analytics'
import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import App from './App'
import PageView, { preparePage } from './components/PageView'
import { site } from './config/site'
import './index.css'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <BrowserRouter>
      <App>
        <PageView />
      </App>
    </BrowserRouter>
  </StrictMode>
)

// עמודים שנוצרו מראש בזמן הבנייה כבר מכילים HTML (כולל 404.html)
const start = () => {
  if (root.hasChildNodes()) hydrateRoot(root, app)
  else createRoot(root).render(app)
}
// קודם יורד הקוד של העמוד הזה, ורק אז העמוד הופך לפעיל. עד אז רואים וקוראים את ה-HTML המוכן
// (אם ההורדה נכשלה, העמוד נשאר קריא והקישורים בו עובדים כרגיל)
preparePage(location.pathname).then(start, () => {})

// סטטיסטיקת כניסות אנונימית של Vercel (בלי עוגיות ובלי פרטים מזהים): כמה מבקרים, אילו עמודים,
// ומאיפה הגיעו – כולל הפניות מעוזרי בינה מלאכותית. אוספת נתונים רק באתר החי, ורק אחרי
// שמפעילים את Web Analytics בלוח הבקרה של Vercel. באחסון ב-JetServer אין את שירות האיסוף של Vercel,
// ולכן רק בכתובות של Vercel.
if (import.meta.env.PROD && location.hostname.endsWith('.vercel.app')) inject()

// Google Analytics: סופר את כל המבקרים באתר החי (מגוגל, מפייסבוק, מוואטסאפ ועוד) ואילו עמודים צפו.
// נטען רק אחרי שהעמוד סיים להיטען, כדי לא להאט את האתר בטלפון. מעברים בין עמודים נספרים אוטומטית
// ("מדידה משופרת" של GA4, לפי היסטוריית הדפדפן).
declare global {
  interface Window {
    dataLayer: unknown[]
  }
}
if (import.meta.env.PROD && location.hostname.endsWith('galilagroup.com')) {
  const startAnalytics = () => {
    window.dataLayer = window.dataLayer || []
    // gtag חייב להעביר את arguments עצמו (ולא מערך), זה מה ש-Google מצפה לו
    // eslint-disable-next-line prefer-rest-params
    const gtag = function (..._args: unknown[]) { window.dataLayer.push(arguments) }
    gtag('js', new Date())
    gtag('config', site.analyticsId)
    const script = document.createElement('script')
    script.async = true
    script.src = `https://www.googletagmanager.com/gtag/js?id=${site.analyticsId}`
    document.head.appendChild(script)
  }
  if (document.readyState === 'complete') setTimeout(startAnalytics, 1000)
  else window.addEventListener('load', () => setTimeout(startAnalytics, 1000), { once: true })
}
