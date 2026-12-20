import BannerVideo from '../components/BannerVideo'
import Blocks, { Rich } from '../components/Blocks'
import GroupTabs from '../components/GroupTabs'
import { FlowerMark, FlowerPhoto } from '../components/Flower'
import Img from '../components/Img'
import Layout from '../components/Layout'
import ReadMore from '../components/ReadMore'
import ShortsSequence from '../components/ShortsSequence'
import Testimonials from '../components/Testimonials'
import { PinIcon } from '../components/icons'
import { areas, introVideo, shorts, youtubeChannel } from '../config/site'
import { home } from '../content'
import { parentSees } from '../content/homeStory'
import { fitQuiz } from '../content/fitQuiz'
import { testimonials } from '../content/testimonials'
import { homeFaq } from '../content/homeFaq'

// המזהים הם מזהי הווידג'טים של העמוד המקורי ב-Elementor (ראו src/content/home.json)
const w = home.widgets
const CTA = 'אני רוצה לשמוע עוד בשיחה טלפונית'

// צבע מהלוגו לכל עיר
const placeColor: Record<string, string> = { חיפה: 'bg-sky/15', 'תל אביב': 'bg-sun/40' }

const team = [
  { name: '1704531', text: '291b3a6', image: '9bbbc86', href: '/הצוות-שלנו/#hila' },
  { name: '8764d0f', text: '1ec4d50', image: '378270b', href: '/הצוות-שלנו/#galit' },
]

export default function Home() {
  return (
    <Layout title={home.metaTitle} contactIntro={w['9e3b821']?.html?.replace(/<[^>]+>/g, '')}>
      {/* סרטון ההיכרות לכל הרוחב; במחשב הרקע עולה לתוכו בקשת, ובראשה הפרח של הלוגו */}
      <section className="relative" aria-label="סרטון היכרות">
        <BannerVideo id={introVideo.id} title={introVideo.title} />
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true" className="pointer-events-none absolute inset-x-0 -bottom-px hidden h-[110px] w-full text-cream lg:block">
          <path d="M260 120C420 120 440 10 600 10S780 120 940 120Z" fill="currentColor" />
        </svg>
        <div className="pointer-events-none absolute bottom-[6px] left-1/2 hidden -translate-x-1/2 lg:block">
          <FlowerMark className="size-[124px]" />
        </div>
      </section>

      {/* פתיח: למי אנחנו ומה הצעד הבא */}
      <section className="mx-auto max-w-[1000px] px-5 pt-9 pb-14 text-center md:pb-24 lg:pt-5">
        <h1>
          <span className="block text-[36px] leading-[1.12] font-extrabold md:text-[60px]">{w['4d9b430'].text}</span>
          <span className="sr-only"> – </span>
          <span className="mt-5 block text-[21px] leading-snug font-medium text-brand-deep md:text-[28px]">{w['c7af937'].text}</span>
        </h1>
        <p className="mx-auto mt-4 max-w-[640px] md:text-[21px]">{w['20fdeab'].html?.replace(/<[^>]+>|🌈/g, '').trim()}.</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-x-7 gap-y-2 md:flex-row">
          <a href="#contact" className="btn px-9 py-4 md:text-[19px]">
            {w['cbf0f2c'].text}
          </a>
          <a href={fitQuiz.path} className="link">
            האם קבוצה מתאימה לילד שלי?
          </a>
        </div>
      </section>

      {/* מה ההורה חווה, ולמה הוקמה גלילה (במקום "אודותינו") */}
      <section id="about" className="overflow-hidden bg-sand px-5 py-14 md:py-24">
        <span id="2" />
        <div className="mx-auto grid max-w-[1100px] items-center gap-10 md:grid-cols-2 md:gap-14">
          <div className="text-center">
            <h2 className="text-[36px] leading-tight font-extrabold text-ink md:text-[46px]">{parentSees.title}</h2>
            <span className="divider mx-auto my-5" />
            <div className="mx-auto max-w-[480px] space-y-4">
              {parentSees.text.map((line) => (
                <p key={line}>{line}</p>
              ))}
              <p className="font-semibold">{parentSees.answer}</p>
            </div>
          </div>
          <FlowerPhoto>
            <Img name="galila-walk-together.jpg" alt="ילדי הקבוצה הולכים יחד עם גלית לאור השקיעה, שניים מהם יד ביד. מצולמים מהגב" sizes="(min-width: 768px) 400px, 75vw" className="size-full object-cover object-top" />
          </FlowerPhoto>
        </div>
      </section>

      {/* השירותים שלנו */}
      <section id="adven" className="px-5 py-14 md:py-24">
        <span id="3" />
        <div className="mx-auto flex max-w-[1100px] flex-col items-center">
          <h2 className="title text-center">הקבוצות שלנו</h2>
          <span className="divider my-5" />
          <p className="mb-10 max-w-[640px] text-center">מיומנויות חברתיות לילדים על הרצף, בקבוצות קטנות של עד 8 ילדים, לפי גיל.</p>

          <div className="grid w-full gap-5 md:grid-cols-2 md:gap-8">
            {areas.map((area) => (
              <article key={area.name} className="card overflow-hidden text-center">
                <div className={`flex justify-center pt-8 pb-5 ${placeColor[area.name]}`}>
                  <span className="flex size-[72px] items-center justify-center rounded-full bg-white text-brand">
                    <PinIcon className="size-9" />
                  </span>
                </div>
                <div className="p-5 md:p-7">
                  <h3 className="flex items-center justify-center gap-2 text-[28px] leading-tight font-bold text-ink">
                    {area.name}
                  </h3>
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
                    כל הפרטים על הקבוצה ב{area.name}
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

      {/* השאלון להורים */}
      <section className="px-5 pt-12 md:pt-20" aria-labelledby="quiz-title">
        <div className="relative mx-auto max-w-[1100px] overflow-hidden rounded-3xl bg-powder px-6 py-10 text-center md:px-12 md:py-16">
          <div className="pointer-events-none absolute -start-16 -top-16 hidden lg:block">
            <FlowerMark className="size-[220px]" />
          </div>
          <div className="pointer-events-none absolute -end-14 -bottom-20 hidden lg:block">
            <FlowerMark className="size-[220px]" />
          </div>
          <h2 id="quiz-title" className="title">{fitQuiz.title}</h2>
          <p className="mx-auto mt-4 max-w-[620px]">{fitQuiz.lead}</p>
          <a href={fitQuiz.path} className="btn mt-6">
            לשאלון הקצר
          </a>
        </div>
      </section>

      {/* כל ההסברים על הקבוצה, ברובריקות */}
      <section className="mx-auto max-w-[1100px] px-5 py-10 md:py-16" aria-labelledby="group-title">
        <span id="4" />
        <span id="5" />
        <h2 id="group-title" className="title text-center">הכול על הקבוצה</h2>
        <span className="divider mx-auto my-5" />
        <p className="mb-5 text-center">בחרו מה מעניין אתכם:</p>
        <GroupTabs />
      </section>

      {/* הצוות שלנו */}
      <section className="bg-sand px-5 py-10 md:py-16">
        <div className="mx-auto max-w-[1100px]">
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
              <h3 className="text-[28px] leading-tight md:text-[30px] font-semibold text-ink">
                <a href={member.href} className="inline-flex min-h-11 items-center hover:text-sky">{w[member.name].text}</a>
              </h3>
              </div>
              <Rich html={w[member.text].html} />
            </article>
          ))}
        </div>
        <p className="mx-auto mt-6 max-w-[760px]">
          אנחנו עובדות יחד כבר הרבה שנים, וקוראות אחת את השנייה. כל אחת מגיעה עם נקודת מבט שונה, והחיבור בינינו יוצר משהו באמצע, שהוא מאוד בריא לילד.
        </p>
        <blockquote className="mx-auto mt-4 max-w-[760px] text-[21px] leading-snug font-semibold text-brand-deep">
          "ביחד ולחוד אנחנו אוהבות לרדת לפרטים הקטנים, לנתח תהליכים ארוכים וליצור משמעות בחיים של ילדים."
        </blockquote>
        <div className="mt-6 text-center">
          <a href="/הצוות-שלנו/" className="btn">
            עוד על הצוות
          </a>
        </div>
        </div>
      </section>

      {/* הורים ממליצים */}
      <section className="px-5 py-10 md:py-16">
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

      {/* איך מתחילים */}
      <section className="bg-sand px-5 py-10 md:py-14" aria-labelledby="start-title">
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
          <h2 id="faq-title" className="title text-center max-md:text-[32px]">
            שאלות נפוצות על הקבוצה החברתית לילדים על הרצף
          </h2>
          <span className="divider my-5" />
          <p className="mb-6 text-center text-lg">ריכזנו כאן תשובות קצרות לשאלות נפוצות על הקבוצות.</p>
        </div>
        <div className="card p-5 md:p-8">
          <Blocks blocks={[{ type: 'faq', items: homeFaq.slice(0, 4) }]} />
          <ReadMore about="שאלות נוספות">
            <Blocks blocks={[{ type: 'faq', items: homeFaq.slice(4) }]} />
          </ReadMore>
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
