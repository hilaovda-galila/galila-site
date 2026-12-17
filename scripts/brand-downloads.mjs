// מוסיף לכל קובץ להורדה את המיתוג של גלילה, כמו בלוח "איך להחליט?": סימן מים על העמוד ופס תחתון
// עם הלוגו, הטלפונים, האתר, פייסבוק, אינסטגרם ושורת "לא להפצה". תוכן העמוד המקורי מוקטן מעט כדי לפנות מקום לפס.
//
// המקורות (בלי מיתוג) נשמרים ב-content-archive/downloads-originals, והתוצאה נכתבת ל-public/downloads.
// הרצה: node scripts/brand-downloads.mjs   (Windows בלבד: הפס וסימן המים מודפסים מ-HTML בעזרת Microsoft Edge,
// כדי שהעברית תוצג נכון). קובץ שכבר ממותג מהמקור (כמו הלוח) פשוט לא שמים בתיקיית המקורות.
import { execFileSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { PDFDocument } from 'pdf-lib'

const root = path.resolve(import.meta.dirname, '..')
const sourceDir = path.join(root, 'content-archive', 'downloads-originals')
const outDir = path.join(root, 'public', 'downloads')
const tmp = path.join(os.tmpdir(), 'galila-brand')
const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'

const fileUrl = (p) => pathToFileURL(p).href
const font = (sub, weight) => fileUrl(path.join(root, 'node_modules/@fontsource/rubik/files', `rubik-${sub}-${weight}-normal.woff2`))
const logo = fileUrl(path.join(root, 'public/images/2024/12/גלילה-600-pix.png'))

// גובה הפס התחתון והגודל של האותיות, לפי רוחב העמוד (בנקודות PDF)
const layout = (w) => {
  const fs = w / 88
  return { fs, footer: fs * 7.2, wm: w / 64 }
}

function overlayHtml(w, h) {
  const { fs, footer, wm } = layout(w)
  const marks = []
  // סימן מים: טקסט אלכסוני חוזר ולוגו שקוף, רק על אזור התוכן (לא על הפס)
  for (let y = -h * 0.1; y < h - footer; y += wm * 9) {
    for (let x = -w * 0.2; x < w; x += wm * 22) {
      const shift = (Math.round(y / (wm * 9)) % 2) * wm * 11
      marks.push(`<span class="mark" style="left:${x + shift}pt;top:${y}pt">גלילה – קבוצה חברתית | לא להפצה · www.galilagroup.com</span>`)
    }
  }
  const logos = [
    [0.18, 0.22],
    [0.62, 0.42],
    [0.28, 0.68],
    [0.8, 0.12],
  ]
    .filter(([, ty]) => ty * h < h - footer - wm * 8)
    .map(([lx, ly]) => `<img class="wm-logo" src="${logo}" style="left:${lx * w}pt;top:${ly * h}pt;width:${wm * 9}pt">`)
  return `<!doctype html><html lang="he" dir="rtl"><head><meta charset="utf-8"><style>
@font-face{font-family:Rubik;font-weight:400;src:url(${font('hebrew', 400)})}
@font-face{font-family:Rubik;font-weight:700;src:url(${font('hebrew', 700)})}
@font-face{font-family:RubikL;font-weight:400;src:url(${font('latin', 400)})}
@font-face{font-family:RubikL;font-weight:700;src:url(${font('latin', 700)})}
@page{size:${w}pt ${h}pt;margin:0}
*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}
html,body{margin:0;background:transparent;font-family:Rubik,RubikL,sans-serif;color:#1d1e1c}
#page{position:relative;width:${w}pt;height:${h}pt;overflow:hidden}
#marks{position:absolute;inset:0 0 ${footer}pt 0;overflow:hidden}

.mark{position:absolute;white-space:nowrap;font-size:${wm * 0.95}pt;color:rgba(184,47,100,.13);transform:rotate(-24deg);transform-origin:right top}
.wm-logo{position:absolute;opacity:.10}
.footer{position:absolute;left:${fs * 1.2}pt;right:${fs * 1.2}pt;bottom:${fs * 0.7}pt;height:${footer - fs * 1.1}pt;
  border:${fs * 0.08}pt solid #e9dfe3;border-radius:${fs * 0.9}pt;background:#f8f7fa;display:flex;align-items:center;gap:${fs}pt;padding:0 ${fs}pt}
.footer img{height:${footer * 0.62}pt;flex:none}
.rows{flex:1;display:flex;flex-direction:column;gap:${fs * 0.35}pt;font-size:${fs}pt;line-height:1.25}
.row{display:flex;justify-content:space-between;gap:${fs}pt;white-space:nowrap}
.row b{font-weight:700}
.sep{border-top:${fs * 0.06}pt solid #e3dbe0}
.small{font-size:${fs * 0.82}pt;color:#555;text-align:center;white-space:normal}
.blue{color:#1f3f86;font-weight:700}
</style></head><body><div id="page">
<div id="marks">${marks.join('')}${logos.join('')}</div>
<div class="footer"><img src="${logo}"><div class="rows">
<div class="row"><span><b>גלית ברנהולץ</b> (ניתוח התנהגות): <span class="blue" dir="ltr">054-948-0868</span> &nbsp;•&nbsp; <b>הילה עובדה</b> (טיפול רגשי): <span class="blue" dir="ltr">050-438-7806</span></span><span>אתר ועזרים נוספים: <span class="blue" dir="ltr">www.galilagroup.com</span></span></div>
<div class="sep"></div>
<div class="row"><span><b>קהילת פייסבוק:</b> מדברים אוטיזם בגיל הרך</span><span><b>עמוד פייסבוק:</b> גלילה קבוצה חברתית</span><span><b>אינסטגרם:</b> <span dir="ltr">@galilagroup</span></span></div>
<div class="small">© כל הזכויות שמורות ל"גלילה - קבוצה חברתית" (הילה עובדה וגלית ברנהולץ). לשימוש אישי, חינוכי וטיפולי בלבד - לא להפצה, להעתקה או לשימוש מסחרי ללא אישור.</div>
</div></div>
</div></body></html>`
}

// מדפיס את שכבת המיתוג לגודל עמוד מסוים (נשמר בזיכרון לפי גודל)
const overlays = new Map()
async function overlayFor(w, h) {
  const key = `${Math.round(w)}x${Math.round(h)}`
  if (overlays.has(key)) return overlays.get(key)
  const html = path.join(tmp, `overlay-${key}.html`)
  const pdf = path.join(tmp, `overlay-${key}.pdf`)
  await writeFile(html, overlayHtml(w, h))
  execFileSync(EDGE, ['--headless=new', '--disable-gpu', '--no-pdf-header-footer', `--user-data-dir=${path.join(tmp, 'edge')}`, `--print-to-pdf=${pdf}`, fileUrl(html)], { stdio: 'ignore' })
  // Edge לפעמים מסיים לכתוב את הקובץ רגע אחרי שהפקודה חוזרת
  for (let i = 0; i < 60 && !existsSync(pdf); i++) await new Promise((r) => setTimeout(r, 500))
  await new Promise((r) => setTimeout(r, 500))
  const bytes = await readFile(pdf)
  overlays.set(key, bytes)
  return bytes
}

if (!existsSync(EDGE)) throw new Error('לא נמצא Microsoft Edge, שבעזרתו נוצר המיתוג')
await rm(tmp, { recursive: true, force: true })
await mkdir(tmp, { recursive: true })

for (const name of (await readdir(sourceDir)).filter((f) => f.endsWith('.pdf'))) {
  const source = await PDFDocument.load(await readFile(path.join(sourceDir, name)))
  const out = await PDFDocument.create()
  out.setTitle(source.getTitle() || 'גלילה – קבוצה חברתית')
  out.setAuthor('גלילה – קבוצה חברתית (הילה עובדה וגלית ברנהולץ)')
  // שכבת המיתוג משובצת פעם אחת לכל גודל עמוד, וכל העמודים משתמשים בה
  const embedded = new Map()
  const originals = await out.embedPages(source.getPages())
  for (const [i, page] of source.getPages().entries()) {
    const { width: w, height: h } = page.getSize()
    const { footer } = layout(w)
    const scale = (h - footer) / h
    const original = originals[i]
    const key = `${Math.round(w)}x${Math.round(h)}`
    if (!embedded.has(key)) embedded.set(key, (await out.embedPdf(await PDFDocument.load(await overlayFor(w, h)), [0]))[0])
    const overlay = embedded.get(key)
    const newPage = out.addPage([w, h])
    newPage.drawPage(original, { x: (w - w * scale) / 2, y: footer, xScale: scale, yScale: scale })
    newPage.drawPage(overlay, { x: 0, y: 0, width: w, height: h })
  }
  await writeFile(path.join(outDir, name), await out.save())
  console.log(`✓ ${name} (${source.getPageCount()} עמודים)`)
}
await rm(tmp, { recursive: true, force: true })
