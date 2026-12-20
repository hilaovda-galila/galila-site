import BannerVideo from '../components/BannerVideo'
import Blocks, { Rich } from '../components/Blocks'
import Img from '../components/Img'
import Layout from '../components/Layout'
import ShortsSequence from '../components/ShortsSequence'
import Testimonials from '../components/Testimonials'
import { PinIcon } from '../components/icons'
import { areas, introVideo, shorts, youtubeChannel } from '../config/site'
import { groupFormats, groupsTogether } from '../content/groups'
import { home } from '../content'
import { goals, parentSees, profile, withParents, workCycle, workStories } from '../content/homeStory'
import { testimonials } from '../content/testimonials'
import { homeFaq } from '../content/homeFaq'

// המזהים הם מזהי הווידג'טים של העמוד המקורי ב-Elementor (ראו src/content/home.json)
const w = home.widgets
const CTA = 'אני רוצה לשמוע עוד בשיחה טלפונית'

const team = [
  { name: '1704531', text: '291b3a6', image: '9bbbc86', href: '/הצוות-שלנו/#hila' },
  { name: '8764d0f', text: '1ec4d50', image: '378270b', href: '/הצוות-שלנו/#galit' },
]

export default function Home() {
  return (
    <Layout title={home.metaTitle} contactIntro={w['9e3b821']?.html?.replace(/<[^>]+>/g, '')}>
      {/* סרטון ההיכרות – לכל רוחב האתר, מתחת לתפריט ומעל הלוגו */}
      <section className="mx-auto max-w-site" aria-label="סרטון היכרות">
        <BannerVideo id={introVideo.id} title={introVideo.title} />
      </section>

      {/* פתיח – הטקסט המקורי, ומתחתיו שלוש עובדות קצרות מהאתר */}
      <section className="mx-auto flex max-w-site flex-col items-center gap-[11px] px-2.5 pt-2.5 pb-10 text-center">
        <Img name="גלילה-600-pix.png" alt="גלילה – קבוצות חברתיות" loading="eager" sizes="(min-width: 700px) 420px, 60vw" className="w-[60%] max-w-[420px]" />
        <h1 className="flex flex-col items-center gap-[11px] font-extrabold text-brand">
          <span className="text-[32px] leading-tight md:text-[41px]">{w['4d9b430'].text}</span>
          <span className="sr-only"> – </span>
          <span className="text-[20px] leading-tight md:text-[23px]">{w['c7af937'].text}</span>
        </h1>
        <Rich html={w['20fdeab'].html} />
        <a href="#contact" className="btn">
          {w['cbf0f2c'].text}
        </a>
        <ul className="mt-4 flex flex-wrap justify-center gap-2 text-[15px]">
          {['קבוצות קטנות, עד 8 ילדים בקבוצה', 'בחיפה ובתל אביב', 'מטפלת רגשית ומנתחת התנהגות'].map((item) => (
            <li key={item} className="rounded-full bg-powder px-4 py-1.5 font-medium text-brand-deep">
              {item}
            </li>
          ))}
        </ul>
      </section>

      {/* מה ההורה חווה, ולמה הוקמה גלילה (במקום "אודותינו") */}
      <section id="about" className="bg-sand px-5 py-14 md:py-20">
        <span id="2" />
        <div className="mx-auto grid max-w-[1100px] items-center gap-8 md:grid-cols-2">
          <div className="text-center">
            <h2 className="text-[36px] leading-tight font-extrabold text-brand md:text-[46px]">{parentSees.title}</h2>
            <span className="divider mx-auto my-5" />
            <div className="space-y-4 text-lg">
              {parentSees.text.map((line) => (
                <p key={line}>{line}</p>
              ))}
              <p className="font-semibold">{parentSees.answer}</p>
            </div>
          </div>
          <Img name="kriger-window-kids.jpg" alt="שלושה ילדים מהקבוצה עומדים זה לצד זה ומסתכלים יחד מהחלון" sizes="(min-width: 768px) 520px, 100vw" className="aspect-square w-full rounded-2xl object-cover object-bottom md:aspect-[4/5]" />
        </div>
      </section>

      {/* העבודה שמאחורי המפגשים: הפרופיל של כל ילד, ואז מה ראינו, מה החלטנו ומה עשינו */}
      <section className="mx-auto max-w-[1100px] px-5 py-14 md:py-20" aria-labelledby="approach-title">
        <h2 id="approach-title" className="title text-center">איך אנחנו עובדות</h2>
        <span className="divider mx-auto my-5" />
        <div className="mx-auto max-w-[760px] text-center text-lg">
          <p>{profile.intro}</p>
          <ul className="my-6 grid gap-3 sm:grid-cols-2">
            {profile.questions.map((question) => (
              <li key={question} className="flex items-center justify-center rounded-2xl bg-powder px-5 py-4 font-medium">
                {question}
              </li>
            ))}
          </ul>
          <p>{profile.outro}</p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {workCycle.map((stage) => (
            <div key={stage.title} className="rounded-2xl bg-sand p-6">
              <h3 className="text-center text-[23px] leading-tight font-extrabold text-brand">{stage.title}</h3>
              <ul className="mt-4 list-disc space-y-3 ps-5">
                {stage.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <h3 className="mt-14 mb-6 text-center text-[28px] leading-tight font-extrabold text-brand md:text-[32px]">וכשמשהו לא עובד, חושבות מחדש</h3>
        <div className="grid gap-6 md:grid-cols-3">
          {workStories.map((item) => (
            <article key={item.name} className="card flex flex-col p-6">
              <h4 className="text-[21px] leading-tight font-extrabold">{item.name}</h4>
              <dl className="mt-4 grow space-y-3">
                {[
                  ['מה ראינו', item.saw],
                  ['מה חשבנו שעומד מאחורי זה', item.thought],
                  ['מה עשינו', item.did],
                ].map(([label, text]) => (
                  <div key={label}>
                    <dt className="font-semibold text-brand-deep">{label}</dt>
                    <dd>{text}</dd>
                  </div>
                ))}
              </dl>
              {item.story && (
                <a href={`/גלילה-קבוצות-חברתיות-2/#story-${item.story}`} className="mt-4 font-medium text-brand-deep underline hover:text-sky">
                  לסיפור המלא
                </a>
              )}
            </article>
          ))}
        </div>
        <p className="mt-5 text-center text-sm text-ink/70">השמות בדויים, ופרטים שונו כדי לשמור על פרטיות הילדים.</p>
      </section>

      {/* השירותים שלנו */}
      <section id="adven" className="bg-sand px-5 py-16 md:py-20">
        <span id="3" />
        <div className="mx-auto flex max-w-[1100px] flex-col items-center">
          <h2 className="title text-center">הקבוצות שלנו</h2>
          <span className="divider my-5" />
          <p className="mb-10 max-w-[640px] text-center text-lg">מיומנויות חברתיות לילדים על הרצף, בקבוצות קטנות של עד 8 ילדים, לפי גיל.</p>

          <div className="grid w-full gap-8 md:grid-cols-2">
            {areas.map((area) => (
              <div key={area.name} className="text-center">
                <h3 className="flex items-center justify-center gap-2 text-[28px] leading-tight font-extrabold text-brand">
                  <PinIcon className="size-6 shrink-0" />
                  {area.name}
                </h3>
                <p className="mt-1 mb-4 text-ink/75">
                  {area.place} · {area.address}
                </p>
                <div className="grid gap-4 sm:grid-cols-2">
                  {area.groups.map((group) => (
                    <article key={group.title} className="card p-5">
                      <h4 className="text-xl leading-snug font-semibold">{group.title}</h4>
                      <p className="mt-3 inline-block rounded-full bg-powder px-3 py-1 text-[15px] font-medium text-brand-deep">
                        {group.day} · {group.time}
                      </p>
                    </article>
                  ))}
                </div>
                <a href={area.page} className="btn mt-5">
                  כל הפרטים על הקבוצה ב{area.name}
                </a>
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(area.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`ניווט בגוגל מפות אל ${area.address} (נפתח בחלון חדש)`}
                  className="mt-5 block text-[15px] font-medium text-brand-deep underline hover:text-sky"
                >
                  ניווט אל {area.place}
                </a>
              </div>
            ))}
          </div>

          {/* איך נראה מפגש בכל קבוצת גיל */}
          <div className="mt-12 w-full">
            <h3 className="mb-6 text-center text-[28px] leading-tight font-extrabold text-brand md:text-[32px]">איך נראה מפגש</h3>
            <div className="grid gap-6 md:grid-cols-2">
              {groupFormats.map((group) => (
                <article key={group.title} className="card p-6 text-center md:p-8">
                  <h4 className="text-[24px] leading-tight font-extrabold">{group.title}</h4>
                  <p className="mt-2 inline-block rounded-full bg-powder px-3 py-1 text-[15px] font-medium text-brand-deep">{group.ages}</p>
                  <p className="mt-4">{group.text}</p>
                </article>
              ))}
            </div>
            <article className="card mt-6 p-6 text-center md:p-8">
              <h4 className="text-[24px] leading-tight font-extrabold">{groupsTogether.title}</h4>
              <ul className="mx-auto mt-4 max-w-[760px] space-y-3">
                {groupsTogether.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          </div>

          <a href="#contact" className="btn mt-10">
            {CTA}
          </a>
        </div>
      </section>

      {/* הצוות שלנו */}
      <section className="mx-auto max-w-[1100px] px-5 py-10">
        <span id="6" />
        <h2 className="title text-center">{w['718463c'].text}</h2>
        <p className="mx-auto mt-4 mb-10 max-w-[640px] text-center text-lg">אחת השאלות הראשונות היא פשוטה: מי יהיה שם עם הילד שלי? אז נכיר. את כל הקבוצות אנחנו מנחות יחד, אחת מהעולם הרגשי ואחת מעולם ניתוח ההתנהגות.</p>
        <div className="grid gap-6 md:grid-cols-2">
          {team.map((member) => (
            <article key={member.name} className="card flex flex-col items-center p-6 text-center md:p-8">
              <div className="size-[170px] shrink-0 overflow-hidden rounded-full bg-powder ring-4 ring-brand-soft/50">
                <Img name={w[member.image].image} alt={w[member.name].text} sizes="170px" className="size-full object-cover object-top" />
              </div>
              <h3 className="mt-5 mb-3 text-[30px] leading-tight font-semibold text-brand">
                <a href={member.href} className="hover:text-sky">{w[member.name].text}</a>
              </h3>
              <Rich html={w[member.text].html} />
            </article>
          ))}
        </div>
        <p className="mx-auto mt-8 max-w-[760px] text-center text-lg">
          אנחנו עובדות יחד כבר הרבה שנים, וקוראות אחת את השנייה. כל אחת מגיעה עם נקודת מבט שונה, והחיבור בינינו יוצר משהו באמצע, שהוא מאוד בריא לילד.
        </p>
        <blockquote className="mx-auto mt-8 max-w-[720px] text-center text-[21px] leading-snug font-semibold text-brand-deep">
          "ביחד ולחוד אנחנו אוהבות לרדת לפרטים הקטנים, לנתח תהליכים ארוכים וליצור משמעות בחיים של ילדים."
        </blockquote>
        <div className="mt-8 text-center">
          <a href="/הצוות-שלנו/" className="btn">
            עוד על הצוות
          </a>
        </div>
      </section>

      {/* הורים ממליצים */}
      <section className="bg-sand px-5 py-14 md:py-16">
        <span id="13" />
        <h2 className="title text-center">{w['3ec2969'].text}</h2>
        <span className="divider mx-auto mt-5 mb-8" />
        <Testimonials items={testimonials} />
        <div className="mt-6 text-center">
          <a href="/גלילה-קבוצות-חברתיות-2/" className="font-medium text-brand-deep underline hover:text-sky">
            תיאורי מקרה מתוך הקבוצות
          </a>
        </div>
      </section>

      {/* מה ההורים מקבלים */}
      <section className="mx-auto max-w-[1100px] px-5 py-14" aria-labelledby="parents-title">
        <h2 id="parents-title" className="title text-center">שיתוף הפעולה איתכם</h2>
        <span className="divider mx-auto my-5" />
        <p className="mx-auto max-w-[680px] text-center text-lg">אתם מלווים את הילד לאורך כל החיים, ואתם יודעים עליו הכי הרבה. לכן אתם העמיתים שלנו בתהליך הלמידה שלו. אנחנו מאמינות שתמיכה של כל המעגלים סביב הילד היא המפתח להצלחה.</p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {withParents.map((item) => (
            <div key={item.title} className="card p-6 text-center">
              <h3 className="text-[22px] font-extrabold">{item.title}</h3>
              <p className="mt-2">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* המודל שלנו – בקצרה; ההסבר המלא במדריך */}
      <section className="bg-sand px-5 py-14 md:py-16" aria-labelledby="model-title">
        <span id="4" />
        <span id="5" />
        <div className="mx-auto max-w-[1100px] text-center">
          <h2 id="model-title" className="title">מה מתרגלים בקבוצה</h2>
          <span className="divider mx-auto my-5" />
          <p className="mx-auto max-w-[760px] text-lg">המפגש מובנה, צפוי וחוזר על עצמו. כשהילד יודע מה יקרה עכשיו ומה יבוא אחר כך, החרדה יורדת והקשב מתפנה ללמידה.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {goals.map(([title, text]) => (
              <div key={title} className="card p-5">
                <h3 className="text-[20px] font-extrabold text-brand">{title}</h3>
                <p className="mt-2">{text}</p>
              </div>
            ))}
          </div>
          <p className="mx-auto mt-6 max-w-[760px]">המודל שלנו אינטגרטיבי: הוא משלב עקרונות מהטיפול הפרא-רפואי, ניתוח התנהגות יישומי (ABA) וכלים מהמודל הרגשי-התנהגותי (CBT). לצד מטרות הקבוצה, לכל ילד יש גם מטרות אישיות.</p>
          <a href="/מיומנויות-חברתיות-לילדים-על-הרצף/" className="mt-5 inline-block font-medium text-brand-deep underline hover:text-sky">
            למדריך המלא להורים: מיומנויות חברתיות לילדים על הרצף
          </a>
        </div>
      </section>

      {/* איך מתחילים */}
      <section className="px-5 py-14" aria-labelledby="start-title">
        <div className="mx-auto max-w-[1100px] text-center">
          <h2 id="start-title" className="title">איך מתחילים</h2>
          <span className="divider mx-auto my-5" />
          <ol className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              ['השאירו פרטים', 'שם מלא, טלפון, אזור וגיל הילד/ה.'],
              ['נחזור אליכם בשיחה טלפונית', 'שיחת הטלפון הראשונה ללא עלות.'],
              ['מפגש היכרות', 'נפגש עם הילד ונכיר אותו דרך משחק משותף, תנועה ומוזיקה.'],
            ].map(([title, text], i) => (
              <li key={title} className="card p-6">
                <span className="mx-auto flex size-11 items-center justify-center rounded-full bg-brand text-lg font-extrabold text-ink">{i + 1}</span>
                <h3 className="mt-4 text-[22px] font-extrabold">{title}</h3>
                <p className="mt-2">{text}</p>
              </li>
            ))}
          </ol>
          <a href="#contact" className="btn mt-10">
            {CTA}
          </a>
        </div>
      </section>

      {/* שאלות נפוצות */}
      <section id="faq" className="mx-auto max-w-[900px] px-5 py-14" aria-labelledby="faq-title">
        <div className="flex flex-col items-center">
          <h2 id="faq-title" className="title text-center">
            שאלות נפוצות על הקבוצה החברתית לילדים על הרצף
          </h2>
          <span className="divider my-5" />
          <p className="mb-6 text-center text-lg">ריכזנו כאן תשובות קצרות לשאלות נפוצות על הקבוצות.</p>
        </div>
        <div className="card p-5 md:p-8">
          <Blocks blocks={[{ type: 'faq', items: homeFaq }]} />
        </div>
      </section>

      {/* תובנות וטיפים מהשטח */}
      <section id="tips" className="mx-auto max-w-[1100px] px-5 py-14" aria-labelledby="tips-title">
        <div className="flex flex-col items-center">
          <h2 id="tips-title" className="title text-center">
            תובנות וטיפים מהשטח
          </h2>
          <span className="divider my-5" />
          <p className="mb-10 max-w-[640px] text-center text-lg">סרטונים קצרים מערוץ היוטיוב של גלילה, עם כלים מעשיים להורים לילדים על הרצף.</p>

          <ShortsSequence videos={shorts} />

          <a href={youtubeChannel} target="_blank" rel="noopener noreferrer" className="btn mt-10 leading-snug">
            לצפייה בכל הסרטונים והטיפים בערוץ היוטיוב שלנו
          </a>
        </div>
      </section>
    </Layout>
  )
}
