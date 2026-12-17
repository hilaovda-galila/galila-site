/**
 * גלילה – רשימת הנרשמים ל"חומרים להורדה"
 *
 * הקוד הזה רץ בחשבון הגוגל של גלילה, מחובר לגיליון Google Sheets:
 * כל הורה שמשאיר פרטים ב"חומרים להורדה" או ב"קורסים מקוונים" נוסף אוטומטית כשורה בלשונית "נרשמים",
 * וכל פנייה מטופס "צרו קשר" (גם אם ההורה לא שלח בסוף את הוואטסאפ) נוספת ללשונית "פניות".
 * לא נשלחים מיילים.
 *
 * התקנה (פעם אחת):
 *  1. בגיליון: תוספים (Extensions) ← Apps Script. מוחקים את מה שכתוב שם, ומדביקים את כל הקובץ הזה.
 *  2. שומרים, בוחרים בפונקציה setup למעלה ולוחצים "הפעלה" (Run). מאשרים את ההרשאות.
 *  3. פריסה (Deploy) ← פריסה חדשה (New deployment) ← סוג: אפליקציית אינטרנט (Web app).
 *     הפעלה בתור (Execute as): אני (Me). למי יש גישה (Who has access): כל אחד (Anyone).
 *  4. מעתיקים את כתובת ה-Web app (מתחילה ב-https://script.google.com/macros/s/...)
 *     ושמים אותה ב-leadsEndpoint שבקובץ src/config/site.ts.
 * אחרי שינוי בקוד: פריסה ← ניהול פריסות ← עריכה ← גרסה חדשה (הכתובת נשארת אותה כתובת).
 */

const SHEET_NAME = 'נרשמים'
const HEADERS = ['תאריך', 'גיל הילד/ה', 'מאובחן/ת על הרצף', 'מייל', 'טלפון', 'עיר', 'אישור דיוור', 'נוסח האישור', 'עמוד']
const CONTACTS_SHEET = 'פניות'
const CONTACTS_HEADERS = ['תאריך', 'שם מלא', 'טלפון', 'אזור', 'גיל הילד/ה', 'עמוד']

// מקבל את הפרטים מהטופס באתר
function doPost(e) {
  const p = (e && e.parameter) || {}
  // פנייה מטופס "צרו קשר": נשמרת כדי לחזור להורה (לא לדיוור), ולכן לא צריך אישור דיוור
  if (p.type === 'contact') {
    if (!p.phone) return json({ ok: false })
    withLock(() =>
      getSheet(CONTACTS_SHEET, CONTACTS_HEADERS).appendRow([new Date(), clean(p.name), asText(p.phone), clean(p.area), clean(p.age), clean(p.page)]),
    )
    return json({ ok: true })
  }
  // בלי מייל או בלי אישור דיוור לא שומרים כלום
  if (!p.email || p.consent !== 'yes') return json({ ok: false })
  withLock(() =>
    getSheet(SHEET_NAME, HEADERS).appendRow([
      new Date(),
      clean(p.age),
      clean(p.diagnosed),
      clean(p.email),
      asText(p.phone),
      clean(p.city),
      'כן',
      clean(p.consentText),
      clean(p.page),
    ]),
  )
  return json({ ok: true })
}

// הרצה ראשונה: יוצר את הלשוניות "נרשמים" ו"פניות" עם הכותרות (אפשר להריץ שוב בלי נזק)
function setup() {
  getSheet(SHEET_NAME, HEADERS)
  getSheet(CONTACTS_SHEET, CONTACTS_HEADERS)
}

// שתי פניות באותו רגע לא דורסות זו את זו
function withLock(fn) {
  const lock = LockService.getScriptLock()
  lock.waitLock(10000)
  try {
    fn()
  } finally {
    lock.releaseLock()
  }
}

function getSheet(name, headers) {
  const ss = SpreadsheetApp.getActiveSpreadsheet()
  let sheet = ss.getSheetByName(name)
  if (!sheet) {
    sheet = ss.insertSheet(name)
    sheet.appendRow(headers)
    sheet.setFrozenRows(1)
    sheet.setRightToLeft(true)
  }
  return sheet
}

// מגביל אורך, ומונע מטקסט שמתחיל ב-= להפוך לנוסחה בגיליון (טלפון שמתחיל ב-+ נשמר כטקסט)
function clean(value) {
  const v = String(value || '').trim().slice(0, 300)
  return /^[=+\-@]/.test(v) ? "'" + v : v
}

// טלפון נשמר תמיד כטקסט, אחרת הגיליון מוחק את ה-0 שבהתחלה
function asText(value) {
  const v = clean(value)
  return v.startsWith("'") ? v : "'" + v
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON)
}
