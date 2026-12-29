import { useState } from 'react'
import BannerVideo from '../components/BannerVideo'
import Blocks, { Rich } from '../components/Blocks'
import GroupTabs from '../components/GroupTabs'
import { Arch, BrandName, FlowerMark, FlowerPhoto, QuizFlower } from '../components/Flower'
import Img from '../components/Img'
import Layout from '../components/Layout'
import ReadMore from '../components/ReadMore'
import ShortsSequence from '../components/ShortsSequence'
import Tabs from '../components/Tabs'
import Testimonials from '../components/Testimonials'
import { areas, introVideo, shorts, site, youtubeChannel } from '../config/site'
import { home } from '../content'
import { parentSees } from '../content/homeStory'
import { fitQuiz } from '../content/fitQuizMeta'
import { testimonials } from '../content/testimonials'
import { homeFaq } from '../content/homeFaq'

// המזהים הם מזהי הווידג'טים של העמוד המקורי ב-Elementor (ראו src/content/home.json)
const w = home.widgets
const CTA = 'אני רוצה שיחה ראשונה, ללא עלות'

// צבע מהלוגו לכל עיר
const placeColor: Record<string, string> = { חיפה: 'bg-sky/15', 'תל אביב': 'bg-sun/40' }

const team = [
  { name: '1704531', text: '291b3a6', image: '9bbbc86', href: '/הצוות-שלנו/#hila' },
  { name: '8764d0f', text: '1ec4d50', image: '378270b', href: '/הצוות-שלנו/#galit' },
]

export default function Home() {
  // בטלפון רואים עיר אחת בכל פעם; במחשב שתיהן זו לצד זו
  const [city, setCity] = useState(areas[0].name)

  return (
    <Layout title={home.metaTitle}>
      {/* סרטון ההיכרות לכל הרוחב; הרקע עולה לתוכו בקשת, ובראשה הפרח של הלוגו */}
      <section className="relative" aria-label="סרטון היכרות">
        <BannerVideo id={introVideo.id} title={introVideo.title} />
        <Arch className="-bottom-px h-[58px] w-[300px] text-cream lg:h-[110px] lg:w-[58%]" />
        <div className="pointer-events-none absolute -bottom-[14px] left-1/2 -translate-x-1/2 lg:bottom-[6px]">
          <FlowerMark className="size-[72px] md:size-[84px] lg:size-[124px]" />
        </div>
      </section>

      {/* פתיח: למי אנחנו ומה הצעד הבא. בטלפון הכול, כולל הכפתור ושני הטלפונים, נכנס במסך הראשון (הלקוחה, 24.12.2026) */}
      <section className="mx-auto max-w-[1000px] px-5 pt-4 pb-12 text-center md:pt-5 md:pb-24 lg:pt-1">
        <BrandName className="w-[132px] md:w-[210px]" textClass="mt-1 text-[18px] md:text-[26px]" />
        <h1 className="mt-3 md:mt-5">
          <span className="block text-[25px] leading-[1.18] font-extrabold md:text-[48px] md:leading-[1.14]">{w['4d9b430'].text}</span>
          <span className="sr-only"> – </span>
          <span className="mt-2 block text-[18px] leading-snug md:mt-3 font-medium text-brand-deep md:text-[28px]">{w['c7af937'].text}</span>
        </h1>
        <p className="mx-auto mt-2 max-w-[640px] text-balance max-md:leading-snug md:mt-4 md:text-[21px]">{w['20fdeab'].html?.replace(/<[^>]+>|🌈/g, '').trim()}.</p>
        {/* בלי קישור לשאלון כאן (הלקוחה, 21.12.2026: הפתיח עמוס מדי). הוא קופץ בכניסה ויש לו מקטע בהמשך */}
        <div className="mt-4 md:mt-6">
          <a href="#contact" className="btn px-9 py-3 md:py-4 md:text-[19px]">
            {CTA}
          </a>
        </div>
        <p className="mt-1 text-base max-md:flex max-md:justify-center max-md:gap-x-4 md:mt-5">
          <span className="max-md:sr-only">מעדיפים להתקשר?</span>{' '}
          {site.phones.map((phone, i) => (
            <span key={phone.href}>
              {i > 0 && <span aria-hidden="true" className="max-md:hidden"> · </span>}
              <a href={phone.href} className="inline-flex min-h-11 items-center gap-1 font-semibold max-md:text-[15px] max-[350px]:text-[14px] md:px-1 whitespace-nowrap text-brand-deep underline hover:text-ink">
                {phone.short} <span dir="ltr">{phone.display}</span>
              </a>
            </span>
          ))}
        </p>
      </section>

      {/* מה ההורה חווה, ולמה הוקמה גלילה (במקום "אודותינו") */}
      <section id="about" className="overflow-hidden bg-sand px-5 py-10 md:py-24">
        <span id="2" />
        <div className="mx-auto grid max-w-[1100px] items-center gap-6 md:grid-cols-2 md:gap-14">
          <div className="text-center">
            <h2 className="text-[30px] leading-tight font-extrabold text-ink md:text-[46px]">{parentSees.title}</h2>
            <span className="divider mx-auto my-5" />
            <div className="mx-auto max-w-[480px] space-y-4">
              {parentSees.text.map((line) => (
                <p key={line}>{line}</p>
              ))}
              <p className="font-semibold">{parentSees.answer}</p>
            </div>
          </div>
          <div className="max-md:mx-auto max-md:w-[250px]">
          <FlowerPhoto>
            <Img name="galila-walk-together.jpg" alt="ילדי הקבוצה הולכים יחד עם גלית לאור השקיעה, שניים מהם יד ביד. מצולמים מהגב" sizes="(min-width: 768px) 400px, 75vw" className="size-full object-cover object-top" />
          </FlowerPhoto>
          </div>
        </div>
      </section>

      {/* השירותים שלנו */}
      <section id="adven" className="px-5 py-10 md:py-24">
        <span id="3" />
        <div className="mx-auto flex max-w-[1100px] flex-col items-center">
          <h2 className="title text-center">הקבוצות שלנו</h2>
          <span className="divider my-5" />
          <p className="mb-10 max-w-[640px] text-center">מיומנויות חברתיות לילדים על הרצף, בקבוצות קטנות של עד 8 ילדים, לפי גיל.</p>

          <div role="group" aria-label="בחירת עיר" className="mb-4 grid w-full grid-cols-2 gap-2 md:hidden">
            {areas.map((area) => (
              <button
                key={area.name}
                type="button"
                aria-pressed={city === area.name}
                onClick={() => setCity(area.name)}
                className={`min-h-12 cursor-pointer rounded-full border px-3 text-[19px] font-semibold transition-colors ${city === area.name ? 'border-brand bg-brand' : 'border-brand-soft bg-white'}`}
              >
                {area.name}
              </button>
            ))}
          </div>
          <div className="grid w-full gap-5 md:grid-cols-2 md:gap-8">
            {areas.map((area) => (
              <article key={area.name} className={`card overflow-hidden text-center ${city === area.name ? '' : 'max-md:hidden'}`}>
                <h3 className={`max-md:sr-only py-6 text-[34px] leading-tight font-extrabold ${placeColor[area.name]}`}>{area.name}</h3>
                <div className="p-5 pt-4 md:p-7 md:pt-5">
                  <p className="mt-1 text-ink/75">
                    {area.place} · {area.address}
                  </p>
                  <ul className="mt-3 divide-y divide-brand-soft/60 border-y border-brand-soft/60">
                    {area.groups.map((group) => (
                      <li key={group.title} className="py-2.5">
                        <span className="block font-semibold">{group.title}</span>
                        <span className="text-brand-deep">
                          {group.day} · {group.time}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <a href={area.page} className="link mt-4">
                    קבוצה חברתית לילדים על הרצף ב{area.name}: כל הפרטים
                  </a>
                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(area.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link mt-1 flex justify-center"
                  >
                    ניווט אל {area.place}
                    <span className="sr-only"> בגוגל מפות, {area.address} (נפתח בחלון חדש)</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* הצוות שלנו */}
      <section className="relative bg-sand px-5 pt-10 pb-16 md:pt-14 md:pb-24">
        <Arch className="bottom-[calc(100%-1px)] h-[40px] w-[260px] text-sand md:h-[70px] md:w-[620px]" />
        <div className="mx-auto max-w-[1100px]">
        <span id="6" />
        <h2 className="title text-center">{w['718463c'].text}</h2>
        <span className="divider mx-auto my-5" />
        <p className="mx-auto mb-8 max-w-[680px] text-center text-balance md:mb-12">מי יהיה שם עם הילד שלי? את כל הקבוצות אנחנו מנחות יחד: הילה, מטפלת רגשית באומנויות (M.A) עם התמחות בחינוך מיוחד, וגלית, מנתחת התנהגות (M.A) שמדריכה מנתחות התנהגות בגני תקשורת. שתינו מביאות לקבוצה ניסיון בעבודה עם ילדים על הרצף בגני תקשורת.</p>
        <div className="grid gap-4 md:grid-cols-2 md:gap-6">
          {team.map((member) => (
            <article key={member.name} className="card p-5 text-center md:p-8">
              <div className="mb-4 flex flex-col items-center gap-3">
              <div className="size-[104px] shrink-0 overflow-hidden rounded-full bg-powder ring-4 ring-sky ring-offset-4 ring-offset-white md:size-[200px]">
                <Img name={w[member.image].image} alt={w[member.name].text} sizes="200px" className="size-full object-cover object-top" />
              </div>
              <h3 className="text-[24px] leading-tight md:text-[30px] font-semibold text-ink">
                <a href={member.href} className="inline-flex min-h-11 items-center hover:text-brand-deep">{w[member.name].text}</a>
              </h3>
              <p className="-mt-3 text-[17px] font-medium md:text-[20px] text-brand-deep">{site.phones.find((phone) => phone.name === w[member.name].text)?.role}</p>
              </div>
              {/* ההשכלה והניסיון תמיד גלויים, גם בטלפון (הלקוחה, 29.12.2026) */}
              <Rich html={w[member.text].html} />
            </article>
          ))}
        </div>
        <p className="mx-auto mt-7 max-w-[760px] text-center text-balance md:mt-10">
          אנחנו עובדות יחד כבר כ-9 שנים, ומספיק לנו מבט כדי להבין אחת את השנייה. כל אחת מביאה נקודת מבט מקצועית משלה, והחיבור ביניהן יוצר גישה שלמה ומאוזנת, שמותאמת לכל ילד.
        </p>
        <blockquote className="mx-auto mt-5 max-md:hidden max-w-[820px] text-center text-[21px] leading-snug font-semibold text-balance text-brand-deep md:text-[30px]">
          "ביחד ולחוד אנחנו אוהבות לרדת לפרטים הקטנים, לנתח תהליכים ארוכים וליצור משמעות בחיים של ילדים."
        </blockquote>
        <div className="mt-6 text-center max-md:hidden">
          <a href="/הצוות-שלנו/" className="btn-quiet">
            עוד על הצוות
          </a>
        </div>
        </div>
      </section>

      {/* הורים ממליצים */}
      <section className="px-5 py-10 md:py-24">
        <span id="13" />
        <h2 className="title text-center">{w['3ec2969'].text}</h2>
        <span className="divider mx-auto mt-5 mb-8" />
        <Testimonials items={testimonials} />
        <p className="mx-auto mt-6 max-w-[640px] text-center text-balance">ההמלצות הן של הורים מהקבוצות בחיפה. גם את הקבוצות בתל אביב אנחנו מנחות יחד.</p>
        <div className="mt-2 text-center">
          <a href="/גלילה-קבוצות-חברתיות-2/" className="link">
            תיאורי מקרה מתוך הקבוצות
          </a>
        </div>
      </section>

      {/* כל ההסברים על הקבוצה, ברובריקות */}
      <section className="bg-sand px-5 py-10 md:py-24" aria-labelledby="group-title">
        <div className="mx-auto max-w-[1100px]">
        <span id="4" />
        <span id="5" />
        <h2 id="group-title" className="title text-center">הכול על הקבוצה</h2>
        <span className="divider mx-auto my-5" />
        <ul className="mx-auto mb-7 grid max-w-[900px] gap-2 text-center text-[17px] leading-snug font-semibold md:mb-14 md:grid-cols-3 md:gap-8 md:text-[21px]">
          {['לכל ילד 2 עד 5 מטרות אישיות', 'אחרי המפגש: עדכון בקבוצת הוואטסאפ של ההורים', 'כל 4 חודשים בערך: דוח מפורט ומפגש עמיתים מקוון איתכם'].map((line) => (
            <li key={line} className="text-balance">
              {line}
            </li>
          ))}
        </ul>
        {/* התמונה קבועה מעל הרובריקות, גם כשהכול סגור וגם כשעוברים ביניהן (הלקוחה, 24.12.2026) */}
        <Img name="IMG_20230822_182639.jpg" alt="הילה וגלית עומדות עם ארבעה ילדים מהקבוצה מול ציורים שתלו על הגדר, מצולמים מהגב" sizes="(min-width: 768px) 640px, 100vw" className="mx-auto mb-7 aspect-[16/10] w-full max-w-[640px] rounded-2xl bg-powder object-cover object-center" />
        <p className="mb-5 text-center">בחרו מה מעניין אתכם:</p>
        <GroupTabs />
        </div>
      </section>

      {/* השאלון להורים */}
      <section className="px-5 py-10 md:py-24" aria-labelledby="quiz-title">
        <div className="relative mx-auto max-w-[1100px] overflow-hidden rounded-3xl bg-powder px-5 py-7 text-center md:px-12 md:py-16">
          <QuizFlower lit={1} center="?" className="mx-auto mb-4 size-[72px] md:mb-5 md:size-[128px]" />
          <h2 id="quiz-title" className="title max-md:text-[28px]">{fitQuiz.title}</h2>
          <p className="mx-auto mt-4 max-w-[620px]">{fitQuiz.lead}</p>
          <a href={fitQuiz.path} className="btn mt-6">
            לשאלון הקצר
          </a>
        </div>
      </section>

      {/* להורים: שאלות נפוצות וסרטוני טיפים, בלשוניות */}
      <section className="mx-auto max-w-[1000px] px-5 pb-20 md:pb-36">
        <span id="faq" className="block scroll-mt-6" />
        <span id="tips" className="block scroll-mt-6" />
        <Tabs
          label="שאלות וטיפים להורים"
          columns="grid-cols-2 mx-auto max-w-[620px]"
          tabs={[
            {
              label: 'שאלות נפוצות',
              hashes: ['faq'],
              content: (
                <>
                  <h2 className="title mb-6 text-center max-md:text-[28px] md:text-[42px]">שאלות נפוצות על הקבוצה החברתית לילדים על הרצף</h2>
                  <div className="card p-5 md:p-8">
                    <div className="[&>div]:my-0 [&>div]:border-t-0">
                      <Blocks blocks={[{ type: 'faq', items: homeFaq.slice(0, 4) }]} />
                    </div>
                    <ReadMore about="שאלות נוספות" showAbout>
                      <div className="[&>div]:my-0 [&>div]:border-t-0">
                        <Blocks blocks={[{ type: 'faq', items: homeFaq.slice(4) }]} />
                      </div>
                    </ReadMore>
                  </div>
                </>
              ),
            },
            {
              label: 'סרטוני טיפים',
              hashes: ['tips'],
              content: (
                <div className="flex flex-col items-center">
                  <h2 className="title text-center max-md:text-[28px] md:text-[42px]">תובנות וטיפים מהשטח</h2>
                  <p className="mt-3 mb-6 max-w-[640px] text-center md:mb-10">סרטונים קצרים מערוץ היוטיוב של גלילה, עם כלים מעשיים להורים לילדים על הרצף.</p>
                  <ShortsSequence videos={shorts} />
                  <a href={youtubeChannel} target="_blank" rel="noopener noreferrer" className="btn-quiet mt-8 leading-snug">
                    לצפייה בכל הסרטונים והטיפים בערוץ היוטיוב שלנו
                  </a>
                </div>
              ),
            },
          ]}
        />
      </section>

      {/* איך מתחילים */}
      <section className="relative bg-sand px-5 pt-10 md:pt-14" aria-labelledby="start-title">
        <Arch className="bottom-[calc(100%-1px)] h-[40px] w-[260px] text-sand md:h-[70px] md:w-[620px]" />
        <div className="mx-auto max-w-[1100px] text-center">
          <h2 id="start-title" className="title">איך מתחילים</h2>
          <span className="divider mx-auto my-5" />
          <ol className="mt-6 grid gap-3 md:mt-8 lg:grid-cols-3 lg:gap-6">
            {[
              ['השאירו פרטים', 'ממש כאן למטה: שם, טלפון, אזור וגיל הילד או הילדה.'],
              ['נחזור אליכם בשיחה טלפונית', 'שיחת הטלפון הראשונה ללא עלות.'],
              // [הלקוחה] (דצמבר 2026): מה קורה במפגש. לא לציין אם הוא בתשלום או בחינם
              ['מפגש היכרות', 'המפגש מתחיל במשחק חופשי עם הילד, כדי ליצור קשר ראשוני וטבעי. נמשיך בהיכרות עם הסיפור שלו דרך העיניים שלכם, וזו גם ההזדמנות שלכם להכיר אותנו ולשאול את כל השאלות שיעלו.'],
            ].map(([title, text], i) => (
              <li key={title} className="card flex items-start gap-4 p-4 text-start md:p-6">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand text-lg font-extrabold text-ink">{i + 1}</span>
                <div>
                  <h3 className="text-[22px] leading-tight font-extrabold">{title}</h3>
                  <p className="mt-1 text-pretty">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </Layout>
  )
}
