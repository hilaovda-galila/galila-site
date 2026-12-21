// יוצר את docs/quiz-answers.html: כל מה שהשאלון "האם הילד שלי מתאים לקבוצה חברתית?" יכול להגיד להורה,
// ישירות מתוך src/content/fitQuiz.ts, כדי שהלקוחה תוכל לקרוא ולאשר. הרצה: node scripts/quiz-answers-doc.mts
import { writeFileSync } from 'node:fs'
import { answerNote, boundaryLine, callText, callTitle, diagnosisNotes, fitQuiz, humble, painLines, questions, results, stories, supportOnlyHard, youngNote, type ResultId } from '../src/content/fitQuiz.ts'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
const label = (q: string, id: string) => questions.find((x) => x.id === q)!.options.find((o) => o.id === id)!.label

// מתי נבחר כל כיוון, במילים פשוטות (לפי decide() ב-fitQuiz.ts, בסדר שבו הוא בודק)
const when: Record<ResultId, string> = {
  older: 'סימנו "יותר מ-9". זה נבדק ראשון.',
  connection: 'אין אף סימן לעניין בילדים (לא "ניגש" ולא "נשאר קרוב"), וסימנו "לא מתקרב אליהם" או "מדבר בעיקר עם עצמו"; וגם במשחק עם ההורים אין אף סימן להנאה, וסימנו "ממשיך כאילו אנחנו לא שם" או "מתרחק כשאנחנו מצטרפים". אבל אם הכי קשה להם ש"דוחים אותו", ש"אומרים שהוא מציק" או ש"לא יודע איך להצטרף", הכיוון הוא "התמונה עוד לא ברורה".',
  young: 'סימנו "פחות מ-4" (אחרי הבדיקה של "הקשר עצמו").',
  diagnosis: 'סימנו שהילד לא מאובחן.',
  talk: 'סימנו בעיקר "לא בטוחים" או "משהו אחר"; או שאין סימן לעניין בילדים ובכל זאת הוא מתרחק; או שאין הנאה במשחק עם ההורים ובכל זאת הוא מתרחק מהם; או שהכי קשה להם ש"הוא לבד, ונראה שזה לא חסר לו".',
  support: 'אין אף סימן לעניין בילדים, או שסומן לפחות אחד מאלה: דוחף; מתרחק מהר אחרי דחייה; מדבר עם עצמו; לא מתקרב; מאבקי כוח; מחכה שמבוגר יפתור; "לא הוגן"; מוותר מיד; קופא או פורש הצידה; צועק או זורק; דוחף או מרביץ; בגן יושב בצד, מחקה ילדים שמכעיסים, מסרב, צריך לזוז, מעברים, רעש, הפסקות, מתפרק בבית; בוכה או צועק כדי להראות מה רוצה; "מתאמץ וחוזר מותש".',
  group: 'כל השאר: יש סימן לעניין בילדים, ואף אחד מהקשיים שבכיוון "עם ליווי קרוב".',
}
const order: ResultId[] = ['group', 'support', 'connection', 'talk', 'young', 'older', 'diagnosis']

const parts: string[] = []
parts.push(`<h1>כל התשובות של השאלון "${esc(fitQuiz.title)}"</h1>
<p class="lead">כל משפט כאן נכתב מראש, והשאלון רק מרכיב אותם לפי מה שההורה סימן. אין משפט שההורה יכול לקבל ולא מופיע כאן. המסמך נוצר ישירות מהשאלון, ולכן הוא תמיד זהה למה שבאתר.</p>
<h2>איך נבנית תשובה</h2>
<ol>
<li><b>כותרת הכיוון</b> (אחד מ-7 הכיוונים שבהמשך)</li>
<li><b>משפט הענווה</b>, זהה לכולם: <q>${esc(humble)}</q></li>
<li>אם צריך: <b>הערה על גיל או אבחנה</b> (חלק ב)</li>
<li><b>משפט לפי "מה הכי קשה לכם לראות"</b> (חלק ג)</li>
<li>מה שההורה סימן, במילים של השאלון, בשתי רשימות: "מה שמראה עניין וקשר" ו"מה שקשה לו כרגע"</li>
<li><b>מה יכול לעמוד מאחורי זה</b>: הפסקה של הכיוון, ועוד עד 3 משפטים לפי מה שסומן (חלק ד)</li>
<li><b>מה כדאי לשקול</b>: הפסקה של הכיוון, משפט הגבול אם סומנה דחיפה או הרבצה (חלק ה)</li>
<li><b>סיפור דומה מהקבוצה שלנו</b>: קישור לתיאור המקרה שדומה למה שסומן (חלק ו)</li>
<li><b>מה אפשר לנסות בבית</b> (בחלק מהכיוונים)</li>
<li><b>הכוכבית</b>, בסוף התשובה ובמסגרת בולטת, זהה לכולם: <q>* ${esc(answerNote)}</q></li>
<li><b>הזמנה לשיחה</b>, זהה לכולם: <q>${esc(callTitle)} ${esc(callText)}</q>, שני הטלפונים וכפתור "שליחת התשובות בוואטסאפ"</li>
</ol>
<h2>חלק א: 7 הכיוונים</h2>`)
order.forEach((id, i) => {
  const r = results[id]
  parts.push(`<section><h3>${i + 1}. ${esc(r.title)}</h3><p class="when"><b>מתי:</b> ${esc(when[id])}</p><dl>
${r.behind ? `<dt>מה יכול לעמוד מאחורי זה</dt><dd>${esc(r.behind)}</dd>` : ''}
${id === 'support' ? `<dt>ואם לא סומן אף דבר שמראה עניין בקשר</dt><dd>${esc(supportOnlyHard)}</dd>` : ''}
<dt>מה כדאי לשקול</dt><dd>${esc(r.why)}</dd>
${r.home ? `<dt>מה אפשר לנסות בבית</dt><dd>${esc(r.home)}</dd>` : ''}
${r.story ? `<dt>הסיפור, אם שום תיאור מקרה לא דומה למה שסומן</dt><dd>${esc(stories.find((s) => s.id === r.story)!.text)}</dd>` : ''}
</dl></section>`)
})
parts.push(`<h2>חלק ב: הערות על גיל ואבחנה</h2><ul>
<li><b>ילד מתחת לגיל 4, כשהכיוון הוא לא "הקבוצות מתחילות בגיל 4":</b> ${esc(youngNote)}</li>
<li><b>"אנחנו בתהליך אבחון":</b> ${esc(diagnosisNotes.process)}</li>
<li><b>"לא מאובחן"</b> (כשהכיוון הוא לא "כדאי שנדבר"): ${esc(diagnosisNotes.no)}</li></ul>`)
parts.push(`<h2>חלק ג: המשפט לפי "מה הכי קשה לכם לראות"</h2><ul>${questions
  .find((q) => q.id === 'pain')!
  .options.map((o) => `<li><b>${esc(o.label)}:</b> ${painLines[o.id] ? esc(painLines[o.id]) : '<i>אין משפט</i>'}</li>`)
  .join('')}</ul>`)
const maybes = questions.flatMap((q) => q.options.filter((o) => o.maybe).map((o) => `<li><b>${esc(o.label)}</b> (${esc(q.q)}): ${esc(o.maybe!)}</li>`))
parts.push(`<h2>חלק ד: משפטי "אולי" לפי מה שסומן</h2><p>מופיעים לכל היותר 3, לפי סדר השאלות.</p><ul>${maybes.join('')}</ul>`)
parts.push(`<h2>חלק ה: משפט הגבול</h2><p>מופיע רק בכיוונים 1, 2 ו-4, כשסומן "${esc(label('peers', 'pushes'))}" או "${esc(label('frustration', 'hits'))}":</p><p><q>${esc(boundaryLine({ frustration: ['hits'] })!)}</q></p>`)
parts.push(`<h2>חלק ו: סיפור דומה מתיאורי המקרה</h2><p>ילד שהתשובה מזכירה בשמו תמיד מקבל קישור. חוץ ממנו נבחרים הסיפורים שהכי דומים למה שסומן, בדרך כלל עד שניים. בכיוונים 3, 5, 6 ו-7, שלא מציעים קבוצה כרגע, מופיע רק קישור לילד שהתשובה הזכירה בשמו, בלי הטקסט.</p><ul>${stories
  .map((s) => `<li><b>${esc(s.name)}:</b> ${esc(s.text)} <q>בואו לקרוא עוד על ${esc(s.name)}</q><br><small>מופיע כשסומן: ${Object.entries(s.match).flatMap(([q, ids]) => ids.map((id) => esc(label(q, id)))).join('; ')}</small></li>`)
  .join('')}</ul>`)
parts.push(`<h2>חלק ז: השאלות והאפשרויות</h2>${questions
  .map((q) => `<h3>${esc(q.q)}${q.multi ? ' <small>(אפשר לסמן כמה)</small>' : ''}</h3><ul>${q.options.map((o) => `${o.head ? `<li class="head">${esc(o.head)}</li>` : ''}<li>${esc(o.label)}</li>`).join('')}</ul>`)
  .join('')}`)

writeFileSync(
  'docs/quiz-answers.html',
  `<!doctype html><html lang="he" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>כל התשובות של השאלון – גלילה</title>
<style>body{font-family:Rubik,Arial,sans-serif;max-width:820px;margin:0 auto;padding:24px 18px 60px;line-height:1.65;color:#1D1E1C;background:#FFFAF8;font-size:17px}
h1{color:#B82F64;font-size:30px;line-height:1.2}h2{margin-top:40px;border-bottom:3px solid #DCCF6F;padding-bottom:6px}h3{color:#B82F64;margin-bottom:6px}
section{background:#fff;border-radius:16px;padding:6px 20px 14px;margin:16px 0;box-shadow:0 2px 16px rgba(0,0,0,.06)}.when{background:#FDF1F4;border-radius:10px;padding:8px 12px}
dt{font-weight:700;margin-top:10px}dd{margin:2px 0 0}li{margin:4px 0}li.head{list-style:none;font-weight:700;color:#B82F64;margin-top:12px}.lead{font-size:19px}small{font-weight:400;color:#555}q{font-style:italic}
@media print{body{background:#fff}section{box-shadow:none;border:1px solid #ddd;break-inside:avoid}}</style></head><body>${parts.join('\n')}</body></html>\n`,
)
console.log('docs/quiz-answers.html')
