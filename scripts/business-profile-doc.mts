// יוצר את docs/google-business-profile.html: טקסטים מוכנים להעתקה לפרופיל העסק בגוגל, והוראות.
// הכול מתוך עובדות שכבר באתר. הרצה: node scripts/business-profile-doc.mts
import { writeFileSync } from 'node:fs'
import { areas, site } from '../src/config/site.ts'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
const copy = (text: string, note = '') => `<div class="copy"><pre${text.startsWith('http') ? ' dir="ltr" style="text-align:right"' : ''}>${esc(text)}</pre><button type="button">העתקה</button>${note ? `<small>${note}</small>` : ''}</div>`

const venue: Record<string, string> = { חיפה: 'מרכז קריגר, אליהו חכים 6', 'תל אביב': "גימנסיה, זאב ז'בוטינסקי 106" }
const description = (city: string, day: string) =>
  `קבוצות חברתיות טיפוליות לילדים וילדות המאובחנים על הרצף האוטיסטי (ASD), בגילאי 4–9, ב${city}. אנחנו הילה עובדה, מטפלת רגשית באומנויות, וגלית ברנהולץ, מנתחת התנהגות, ואת כל הקבוצות אנחנו מנחות יחד.

בקבוצות קטנות של עד 8 ילדים, לפי גיל, מתרגלים מיומנויות חברתיות: להצטרף למשחק, לחכות לתור, לשתף פעולה, להתמודד עם הפסד ולפתור בעיות יחד. לצד מטרות הקבוצה, לכל ילד יש 2 עד 5 מטרות אישיות.

אנחנו עובדות בשיתוף פעולה מלא עם ההורים, ובאישורם גם עם הגן ובית הספר. נפגשים ב${day} ב${venue[city]}.`

const services = areas[0].groups.map((g) => g.title.replace('קבוצה לגילאי', 'קבוצה חברתית לגילאי'))
const serviceText = [
  'קבוצה חברתית טיפולית לילדי גן על הרצף, עד 8 ילדים. מתחילים בטקס פתיחה קבוע, ממשיכים לפעילות קצרה ומחברת, והילדים בוחרים יחד במה לשחק.',
  'קבוצה חברתית טיפולית לילדי כיתות א׳–ג׳ על הרצף, עד 8 ילדים. משחק תנועה, מעגל שיח, ומשחקים חברתיים בחצר שמזמנים פתרון בעיות והתמודדות עם ניצחון והפסד.',
]
const posts = [
  ['קבוצות חברתיות בחיפה ובתל אביב', `הקבוצות של גלילה נפגשות בימי שלישי בחיפה ובימי ראשון בתל אביב: גילאי 4–6 ב-16:00, וגילאי 7–9 ב-17:30. עד 8 ילדים בקבוצה, ואת כולן אנחנו, הילה וגלית, מנחות יחד.`, `${site.url}/`],
  ['למה ילדים על הרצף מחבקים זרים?', 'חיבוק של אנשים שהילד כמעט לא מכיר יכול להיות יוזמה חברתית, ויכול להיות גם צורך בתחושה. כשזה צורך בתחושה, אפשר לתת לו מענה מראש, בדרכים בטוחות. כשזו יוזמה חברתית, אפשר ללמד אותו דרכים אחרות להגיד שלום. כתבנו על זה מדריך להורים.', `${site.url}/hugging-strangers-autism-guide/`],
  ['חומרים להורדה בחינם', 'סיפורים חברתיים, לוחות תקשורת, משחקים ומתכונים אורייניים שהכנו בגלילה, לשימוש בבית עם הילד. משאירים פרטים, וכל הקבצים נפתחים.', `${site.url}/חומרים-להורדה/`],
]

for (const area of areas) {
  const length = description(area.name, area.groups[0].day).length
  if (length > 750) throw new Error(`התיאור של ${area.name} ארוך מדי: ${length}`)
}

const html = `<!doctype html><html lang="he" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>פרופיל העסק של גלילה בגוגל</title>
<style>body{font:18px/1.6 Rubik,Arial,sans-serif;max-width:820px;margin:auto;padding:24px 18px 80px;color:#1D1E1C;background:#FFFAF8}h1,h2{line-height:1.2;color:#B82F64}h2{margin-top:2.2em;border-top:3px solid #DCCF6F;padding-top:.7em}h3{margin:1.4em 0 .3em}.copy{background:#fff;border:1px solid #eccbd7;border-radius:12px;padding:12px 16px;margin:8px 0 16px}.copy pre{font:inherit;white-space:pre-wrap;overflow-wrap:anywhere;margin:0 0 8px}button{font:inherit;font-weight:600;background:#E6578C;color:#1D1E1C;border:0;border-radius:8px;min-height:44px;padding:4px 18px;cursor:pointer}small{margin-inline-start:12px}li{margin:.4em 0}.warn{background:#FDF1F4;border-radius:12px;padding:12px 18px}</style>
<h1>פרופיל העסק של גלילה בגוגל</h1>
<p>כל הטקסטים מוכנים להעתקה, ונכתבו רק מעובדות שכבר מופיעות באתר.</p>
<h2>1. עכשיו, בזמן שמחכים לגוגל</h2>
<div class="warn"><ul>
<li><b>לא משנים</b> את השם, הכתובת, הטלפון והקטגוריה עד שמגיעה תשובה. ליתר ביטחון: שינוי כזה עלול לעכב את האישור או לדרוש אימות נוסף.</li>
<li><b>לא פותחים פרופיל נוסף</b> לאותה כתובת. גוגל מרשה פרופיל אחד לכל מקום.</li>
<li>אם האימות נדחה, שלחו לי צילום מסך של ההודעה ונבין מה חסר בסרטון.</li>
</ul></div>
<p>מה כן כדאי להכין: לבחור תמונות (חלק 4), ולהכין את ההודעה להורים (חלק 6).</p>
<h2>2. אחרי האישור: הפרטים</h2><p class="warn">ממלאים רק את העיר של הפרופיל שאושר. העיר השנייה: חלק 7.</p>
<h3>שם העסק</h3>${copy('גלילה – קבוצה חברתית', 'אותו שם בכל מקום. השם צריך להיות זהה לשם שעל השלט שצילמתן, בלי להוסיף "חיפה" או "אוטיזם".')}
<h3>טלפון ראשי (גלית)</h3>${copy(site.phones[0].display)}<h3>טלפון נוסף (הילה)</h3>${copy(site.phones[1].display)}
<h3>שעות פעילות</h3><p>רק השעות שבהן אתן באמת במקום: בחיפה ימי שלישי מ-16:00, בתל אביב ימי ראשון מ-16:00. את שעת הסיום אתן ממלאות, כי היא לא מופיעה באתר. אם אפשר להגיע רק בתיאום מראש, גוגל מבקש להשאיר את השעות ריקות.</p>
${areas.map((a) => `<h3 style="border-top:1px solid #eccbd7;padding-top:1em">${a.name}: קישור לאתר</h3>${copy(site.url + a.page, 'לעמוד של העיר, ולא לעמוד הבית.')}<h3>${a.name}: תיאור העסק</h3>${copy(description(a.name, a.groups[0].day))}`).join('\n')}
<h2>3. שירותים</h2>${services.map((s, i) => `<h3>${esc(s)}</h3>${copy(serviceText[i])}`).join('')}
<h2>4. תמונות</h2><ul>
<li>הלוגו, ותמונה שלכן יחד.</li><li>חדר הפעילות והחצר בכל מקום, כשהם ריקים.</li><li>הכניסה מהרחוב. היא עוזרת להורים למצוא אתכן, וגם לגוגל לזהות את המקום.</li>
<li><b>בלי פנים של ילדים</b>, גם לא ברקע ולא בתמונות שתלויות על הקיר.</li></ul>
<h2>5. שלושה פוסטים מוכנים לפרופיל</h2><p>אחד בשבוע. בכל פוסט בוחרים כפתור "מידע נוסף" ומדביקים את הקישור.</p>
${posts.map(([t, x, u]) => `<h3>${esc(t)}</h3>${copy(x)}${copy(u)}`).join('')}
<h2>6. ביקורות מהורים</h2><p>אחרי האישור יופיע בפרופיל כפתור "בקשת ביקורות" עם קישור קצר. מדביקים אותו בסוף ההודעה:</p>
${copy('שלום, פתחנו לגלילה עמוד בגוגל, כדי שהורים נוספים יוכלו למצוא אותנו. אם מתאים לכם, נשמח שתכתבו שם כמה מילים על החוויה שלכם. זו לגמרי בחירה שלכם. חשוב לנו לשמור על פרטיות הילדים, והביקורת גלויה לכולם ומופיעה עם שם הפרופיל שלכם בגוגל, אז בבקשה בלי שם הילד ובלי פרטים מזהים. תודה, הילה וגלית')}
<ul><li>לא מציעים הנחה או מתנה תמורת ביקורת, ולא מבקשים רק מהמרוצים. שני הדברים אסורים לפי גוגל.</li><li>בתשובה לביקורת לא מאשרים שהילד היה אצלכן ולא מזכירים שום פרט עליו.</li></ul>
<h3>תשובה לביקורת טובה</h3>${copy('תודה רבה על המילים החמות. הן משמחות אותנו מאוד. הילה וגלית')}
<h3>תשובה לביקורת פחות טובה</h3>${copy(`תודה שכתבתם לנו. חשוב לנו לשמוע, ונשמח לדבר איתכם בטלפון: גלית ${site.phones[0].display}, הילה ${site.phones[1].display}.`)}
<h2>7. העיר השנייה</h2><p>לכל מקום פרופיל נפרד, עם אותו שם, ורק אם יש לכן רשות לייצג בו את העסק. גוגל לא מאשר קבוצה קבועה במקום שאינו שלכן בלי רשות כזאת, ולכן כדאי לבקש מהמקום אישור בכתב. זה נכון גם לפרופיל הראשון: אם גוגל ישאל, אישור כזה יעזור. מתחילים בעיר השנייה רק אחרי שהראשון אושר.</p>
<h2>8. Bing, עשר דקות נוספות</h2><p>אחרי שגוגל מאשר, נכנסים ל-bing.com/forbusiness ובוחרים בייבוא מ-Google. כך אותם פרטים מופיעים גם במפות של Bing.</p>
<script>document.querySelectorAll('button').forEach(b=>b.onclick=async()=>{const p=b.previousElementSibling;try{await navigator.clipboard.writeText(p.textContent);b.textContent='הועתק'}catch{getSelection().selectAllChildren(p);b.textContent='סומן, לחצו Ctrl+C'}setTimeout(()=>b.textContent='העתקה',1800)})</script></html>`
writeFileSync(new URL('../docs/google-business-profile.html', import.meta.url), html)
console.log('docs/google-business-profile.html', areas.map((a) => description(a.name, a.groups[0].day).length))
