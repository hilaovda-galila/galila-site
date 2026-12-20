import BannerVideo from '../components/BannerVideo'
import Blocks, { Rich } from '../components/Blocks'
import Img from '../components/Img'
import Layout from '../components/Layout'
import ReadMore from '../components/ReadMore'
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

const firstSentence = (text: string) => text.slice(0, text.indexOf('. ') + 1)

const team = [
  { name: '1704531', text: '291b3a6', image: '9bbbc86', href: '/הצוות-שלנו/#hila' },
  { name: '8764d0f', text: '1ec4d50', image: '378270b', href: '/הצוות-שלנו/#galit' },
]

export default function Home() {
  return (
    <Layout title={home.metaTitle} contactIntro={w['9e3b821']?.html?.replace(/<[^>]+>/g, '')}>
      {/* סרטון ההיכרות – לכל רוחב האתר, מתחת לתפריט */}
      <section className="mx-auto max-w-site" aria-label="סרטון היכרות">
        <BannerVideo id={introVideo.id} title={introVideo.title} />
      </section>

      {/* פתיח – הטקסט המקורי, ומתחתיו שלוש עובדות קצרות מהאתר */}
      <section className="mx-auto flex max-w-site flex-col items-center gap-[11px] px-2.5 pt-6 pb-8 text-center md:pt-10 md:pb-10">
        <h1 className="flex flex-col items-center gap-[11px] font-extrabold text-brand">
          <span className="text-[32px] leading-tight md:text-[41px]">{w['4d9b430'].text}</span>
          <span className="sr-only"> – </span>
          <span className="text-[20px] leading-tight md:text-[23px]">{w['c7af937'].text}</span>
        </h1>
        <Rich html={w['20fdeab'].html} />
        <a href="#contact" className="btn">
          {w['cbf0f2c'].text}
        </a>
        <ul className="mt-4 flex flex-wrap justify-center gap-2 text-base">
          {['קבוצות קטנות, עד 8 ילדים בקבוצה', 'בחיפה ובתל אביב', 'מטפלת רגשית ומנתחת התנהגות'].map((item) => (
            <li key={item} className="rounded-full bg-powder px-4 py-1.5 font-medium text-brand-deep">
              {item}
            </li>
          ))}
        </ul>
      </section>

      {/* מה ההורה חווה, ולמה הוקמה גלילה (במקום "אודותינו") */}
      <section id="about" className="bg-sand px-5 py-10 md:py-20">
        <span id="2" />
        <div className="mx-auto grid max-w-[1100px] items-center gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-center text-[36px] leading-tight font-extrabold text-brand md:text-[46px]">{parentSees.title}</h2>
            <span className="divider mx-auto my-5" />
            <div className="mx-auto max-w-[480px] space-y-4">
              {parentSees.text.map((line) => (
                <p key={line}>{line}</p>
              ))}
              <p className="font-semibold">{parentSees.answer}</p>
            </div>
          </div>
          <Img name="kriger-window-kids.jpg" alt="שלושה ילדים מהקבוצה עומדים זה לצד זה ומסתכלים יחד מהחלון" sizes="(min-width: 768px) 520px, 100vw" className="aspect-[5/4] w-full rounded-2xl object-cover object-[50%_85%] md:aspect-[4/5] md:object-bottom" />
        </div>
      </section>

      {/* העבודה שמאחורי המפגשים: הפרופיל של כל ילד, ואז מה ראינו, מה החלטנו ומה עשינו */}
      <section className="mx-auto max-w-[1100px] px-5 py-10 md:py-20" aria-labelledby="approach-title">
        <h2 id="approach-title" className="title text-center">איך אנחנו עובדות</h2>
        <span className="divider mx-auto my-5" />
        <div className="mx-auto max-w-[760px]">
          <p>{profile.intro}</p>
          <ul className="mt-5 mb-4 grid gap-2 md:my-6 md:grid-cols-2 md:gap-3">
            {profile.questions.map((question) => (
              <li key={question} className="flex items-center rounded-2xl bg-powder px-4 py-2.5 font-medium md:px-5 md:py-4">
                {question}
              </li>
            ))}
          </ul>
          <p>{profile.outro}</p>
        </div>

        <div className="mt-8 grid gap-4 md:mt-12 md:grid-cols-3 md:gap-6">
          {workCycle.map((stage) => (
            <div key={stage.title} className="rounded-2xl bg-sand p-5 md:p-6">
              <h3 className="text-[25px] leading-tight font-extrabold text-brand">{stage.title}</h3>
              <ul className="mt-4 list-disc ps-5">
                <li>{stage.points[0]}</li>
              </ul>
              <ReadMore about={stage.title}>
                <ul className="mt-3 list-disc space-y-3 ps-5">
                  {stage.points.slice(1).map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </ReadMore>
            </div>
          ))}
        </div>

        <h3 className="mt-10 mb-6 text-center md:mt-14 text-[28px] leading-tight font-extrabold text-brand md:text-[32px]">וכשמשהו לא עובד, חושבות מחדש</h3>
        <div className="swipe md:grid md:grid-cols-3 md:gap-6">
          {workStories.map((item) => (
            <article key={item.name} className="card p-6">
              <h4 className="text-[21px] leading-tight font-extrabold">{item.name}</h4>
              <p className="mt-4 font-semibold text-brand-deep">מה ראינו</p>
              <p>{item.saw}</p>
              <ReadMore about={item.name}>
                {[
                  ['מה חשבנו שעומד מאחורי זה', item.thought],
                  ['מה עשינו', item.did],
                ].map(([label, text]) => (
                  <div key={label} className="mt-3">
                    <p className="font-semibold text-brand-deep">{label}</p>
                    <p>{text}</p>
                  </div>
                ))}
                {item.story && (
                  <a href={`/גלילה-קבוצות-חברתיות-2/#story-${item.story}`} className="link mt-2">
                    לסיפור המלא<span className="sr-only">: {item.name}</span>
                  </a>
                )}
              </ReadMore>
            </article>
          ))}
        </div>
        <p className="mt-5 text-center text-base text-ink/75">השמות בדויים, ופרטים שונו כדי לשמור על פרטיות הילדים.</p>
      </section>

      {/* השירותים שלנו */}
      <section id="adven" className="bg-sand px-5 py-10 md:py-20">
        <span id="3" />
        <div className="mx-auto flex max-w-[1100px] flex-col items-center">
          <h2 className="title text-center">הקבוצות שלנו</h2>
          <span className="divider my-5" />
          <p className="mb-10 max-w-[640px] text-center">מיומנויות חברתיות לילדים על הרצף, בקבוצות קטנות של עד 8 ילדים, לפי גיל.</p>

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
                <div className="grid grid-cols-2 gap-3 md:gap-4">
                  {area.groups.map((group) => (
                    <article key={group.title} className="card px-2 py-4 md:p-5">
                      <h4 className="text-lg leading-snug md:text-xl font-semibold">{group.title}</h4>
                      <p className="mt-3 inline-block rounded-full bg-powder px-3 py-1 text-base font-medium text-brand-deep">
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
                  className="link mt-2 flex justify-center"
                >
                  ניווט אל {area.place}
                  <span className="sr-only"> בגוגל מפות, {area.address} (נפתח בחלון חדש)</span>
                </a>
              </div>
            ))}
          </div>

          {/* איך נראה מפגש בכל קבוצת גיל */}
          <div className="mt-12 w-full">
            <h3 className="mb-6 text-center text-[28px] leading-tight font-extrabold text-brand md:text-[32px]">איך נראה מפגש</h3>
            <Img name="kriger-room-chairs.jpg" alt="חדר הפעילות לפני מפגש: כיסאות כחולים מסודרים במעגל" sizes="(min-width: 1100px) 1100px, 100vw" className="mb-6 aspect-[16/9] w-full rounded-2xl object-cover object-[50%_52%] md:aspect-[21/8]" />
            <div className="grid gap-4 md:grid-cols-2 md:gap-6">
              {groupFormats.map((group) => (
                <article key={group.title} className="card p-5 md:p-8">
                  <h4 className="text-[24px] leading-tight font-extrabold">{group.title}</h4>
                  <p className="mt-2 inline-block rounded-full bg-powder px-3 py-1 text-base font-medium text-brand-deep">{group.ages}</p>
                  <p className="mt-4">{firstSentence(group.text)}</p>
                  <ReadMore about={group.title}>
                    <p className="mt-2">{group.text.slice(firstSentence(group.text).length + 1)}</p>
                  </ReadMore>
                </article>
              ))}
            </div>
            <article className="card mt-4 p-5 md:mt-6 md:p-8">
              <h4 className="text-[24px] leading-tight font-extrabold">{groupsTogether.title}</h4>
              <ul className="mt-4 list-disc ps-5">
                <li>{groupsTogether.points[0]}</li>
              </ul>
              <ReadMore about={groupsTogether.title}>
                <ul className="mt-3 list-disc space-y-3 ps-5">
                  {groupsTogether.points.slice(1).map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </ReadMore>
            </article>
          </div>

          <a href="#contact" className="btn mt-7 md:mt-10">
            {CTA}
          </a>
        </div>
      </section>

      {/* הצוות שלנו */}
      <section className="mx-auto max-w-[1100px] px-5 py-10">
        <span id="6" />
        <h2 className="title text-center">{w['718463c'].text}</h2>
        <p className="mx-auto mt-4 mb-6 max-w-[680px] md:mb-10">אחת השאלות הראשונות היא פשוטה: מי יהיה שם עם הילד שלי? אז נכיר. את כל הקבוצות אנחנו מנחות יחד, אחת מהעולם הרגשי ואחת מעולם ניתוח ההתנהגות.</p>
        <div className="grid gap-4 md:grid-cols-2 md:gap-6">
          {team.map((member) => (
            <article key={member.name} className="card p-5 md:p-8 md:text-center">
              <div className="mb-3 flex items-center gap-4 md:flex-col">
              <div className="size-[92px] shrink-0 md:size-[170px] overflow-hidden rounded-full bg-powder ring-4 ring-brand-soft/50">
                <Img name={w[member.image].image} alt={w[member.name].text} sizes="170px" className="size-full object-cover object-top" />
              </div>
              <h3 className="text-[28px] leading-tight md:text-[30px] font-semibold text-brand">
                <a href={member.href} className="inline-flex min-h-11 items-center hover:text-sky">{w[member.name].text}</a>
              </h3>
              </div>
              <Rich html={w[member.text].html} />
            </article>
          ))}
        </div>
        <div className="mt-8 grid items-center gap-8 md:grid-cols-2">
          <Img name="hila-galit-kriger.jpg" alt="הילה עובדה וגלית ברנהולץ יושבות יחד על כיסאות הילדים בחדר הפעילות של גלילה" sizes="(min-width: 768px) 530px, 100vw" className="aspect-[4/3] w-full rounded-2xl object-cover object-[50%_65%]" />
          <div>
        <p>
          אנחנו עובדות יחד כבר הרבה שנים, וקוראות אחת את השנייה. כל אחת מגיעה עם נקודת מבט שונה, והחיבור בינינו יוצר משהו באמצע, שהוא מאוד בריא לילד.
        </p>
        <blockquote className="mt-6 border-s-[3px] border-sun ps-4 text-[21px] leading-snug font-semibold text-brand-deep">
          "ביחד ולחוד אנחנו אוהבות לרדת לפרטים הקטנים, לנתח תהליכים ארוכים וליצור משמעות בחיים של ילדים."
        </blockquote>
        <a href="/הצוות-שלנו/" className="btn mt-6">
          עוד על הצוות
        </a>
          </div>
        </div>
      </section>

      {/* הורים ממליצים */}
      <section className="bg-sand px-5 py-10 md:py-16">
        <span id="13" />
        <h2 className="title text-center">{w['3ec2969'].text}</h2>
        <span className="divider mx-auto mt-5 mb-8" />
        <Testimonials items={testimonials} />
        <div className="mt-6 text-center">
          <a href="/גלילה-קבוצות-חברתיות-2/" className="link">
            תיאורי מקרה מתוך הקבוצות
          </a>
        </div>
      </section>

      {/* מה ההורים מקבלים */}
      <section className="mx-auto max-w-[1100px] px-5 py-10 md:py-14" aria-labelledby="parents-title">
        <h2 id="parents-title" className="title text-center">שיתוף הפעולה איתכם</h2>
        <span className="divider mx-auto my-5" />
        <p className="mx-auto max-w-[760px]">אתם מלווים את הילד לאורך כל החיים, ואתם יודעים עליו הכי הרבה. לכן אתם העמיתים שלנו בתהליך הלמידה שלו. אנחנו מאמינות שתמיכה של כל המעגלים סביב הילד היא המפתח להצלחה.</p>
        <div className="mt-6 grid gap-4 md:mt-8 md:grid-cols-3 md:gap-6">
          {withParents.map((item) => (
            <div key={item.title} className="card p-5 md:p-6">
              <h3 className="text-[22px] font-extrabold">{item.title}</h3>
              <p className="mt-2">{firstSentence(item.text)}</p>
              <ReadMore about={item.title}>
                <p className="mt-1">{item.text.slice(firstSentence(item.text).length + 1)}</p>
              </ReadMore>
            </div>
          ))}
        </div>
      </section>

      {/* המודל שלנו – בקצרה; ההסבר המלא במדריך */}
      <section className="bg-sand px-5 py-10 md:py-16" aria-labelledby="model-title">
        <span id="4" />
        <span id="5" />
        <div className="mx-auto max-w-[1100px] text-center">
          <h2 id="model-title" className="title">מה מתרגלים בקבוצה</h2>
          <span className="divider mx-auto my-5" />
          <p className="mx-auto max-w-[760px] text-start">המפגש מובנה, צפוי וחוזר על עצמו. כשהילד יודע מה יקרה עכשיו ומה יבוא אחר כך, החרדה יורדת והקשב מתפנה ללמידה.</p>
          <div className="mt-6 goals max-md:divide-y max-md:divide-brand-soft/60 max-md:px-5 md:mt-8 md:grid md:grid-cols-2 md:gap-4 lg:grid-cols-4">
            {goals.map(([title, text]) => (
              <div key={title} className="goal py-3 text-start md:p-5">
                <h3 className="text-[21px] font-extrabold text-brand">{title}</h3>
                <p className="md:mt-2">{text}</p>
              </div>
            ))}
          </div>
          <p className="mx-auto mt-6 max-w-[760px] text-start">המודל שלנו אינטגרטיבי: הוא משלב עקרונות מהטיפול הפרא-רפואי, ניתוח התנהגות יישומי (ABA) וכלים מהמודל הרגשי-התנהגותי (CBT). לצד מטרות הקבוצה, לכל ילד יש גם מטרות אישיות.</p>
          <a href="/מיומנויות-חברתיות-לילדים-על-הרצף/" className="link mt-4">
            למדריך המלא להורים: מיומנויות חברתיות לילדים על הרצף
          </a>
        </div>
      </section>

      {/* איך מתחילים */}
      <section className="px-5 py-10 md:py-14" aria-labelledby="start-title">
        <div className="mx-auto max-w-[1100px] text-center">
          <h2 id="start-title" className="title">איך מתחילים</h2>
          <span className="divider mx-auto my-5" />
          <ol className="mt-6 grid gap-3 md:mt-8 md:grid-cols-3 md:gap-6">
            {[
              ['השאירו פרטים', 'שם מלא, טלפון, אזור וגיל הילד/ה.'],
              ['נחזור אליכם בשיחה טלפונית', 'שיחת הטלפון הראשונה ללא עלות.'],
              ['מפגש היכרות', 'נפגש עם הילד ונכיר אותו דרך משחק משותף, תנועה ומוזיקה.'],
            ].map(([title, text], i) => (
              <li key={title} className="card flex items-start gap-4 p-4 text-start md:p-6">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand text-lg font-extrabold text-ink">{i + 1}</span>
                <div>
                  <h3 className="text-[22px] leading-tight font-extrabold">{title}</h3>
                  <p className="mt-1">{text}</p>
                </div>
              </li>
            ))}
          </ol>
          <a href="#contact" className="btn mt-7 md:mt-10">
            {CTA}
          </a>
        </div>
      </section>

      {/* שאלות נפוצות */}
      <section id="faq" className="mx-auto max-w-[900px] px-5 py-10 md:py-14" aria-labelledby="faq-title">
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
      <section id="tips" className="mx-auto max-w-[1100px] px-5 py-10 md:py-14" aria-labelledby="tips-title">
        <div className="flex flex-col items-center">
          <h2 id="tips-title" className="title text-center">
            תובנות וטיפים מהשטח
          </h2>
          <span className="divider my-5" />
          <p className="mb-6 max-w-[640px] text-center md:mb-10">סרטונים קצרים מערוץ היוטיוב של גלילה, עם כלים מעשיים להורים לילדים על הרצף.</p>

          <ShortsSequence videos={shorts} />

          <a href={youtubeChannel} target="_blank" rel="noopener noreferrer" className="btn mt-10 leading-snug">
            לצפייה בכל הסרטונים והטיפים בערוץ היוטיוב שלנו
          </a>
        </div>
      </section>
    </Layout>
  )
}
