import BannerVideo from '../components/BannerVideo'
import Blocks, { Rich } from '../components/Blocks'
import GroupTabs from '../components/GroupTabs'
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

// תמונה מכל עיר: מי נמצא שם ואיך נראה החדר
const placePhotos: Record<string, { name: string; alt: string; className: string }> = {
  חיפה: {
    name: 'kriger-room-chairs.jpg',
    alt: 'חדר הפעילות במרכז קריגר בחיפה: כיסאות כחולים מסודרים במעגל',
    className: 'aspect-[16/10] w-full bg-powder object-cover object-[50%_52%]',
  },
  'תל אביב': {
    name: 'gymnasia-room.jpg',
    alt: 'ילדים משחקים עם המנחה בחדר הפעילות בגימנסיה בתל אביב. פני הילדים מכוסות בסמיילי',
    className: 'aspect-[16/10] w-full bg-powder object-cover object-[50%_32%]',
  },
}

const team = [
  { name: '1704531', text: '291b3a6', image: '9bbbc86', href: '/הצוות-שלנו/#hila' },
  { name: '8764d0f', text: '1ec4d50', image: '378270b', href: '/הצוות-שלנו/#galit' },
]

export default function Home() {
  return (
    <Layout title={home.metaTitle} contactIntro={w['9e3b821']?.html?.replace(/<[^>]+>/g, '')}>
      {/* פתיח: מי אנחנו ולמי, לצד תמונה שלנו עם הילדים */}
      <section className="mx-auto grid max-w-[1200px] items-center gap-8 px-5 pt-8 pb-12 md:grid-cols-[1fr_1.1fr] md:gap-14 md:pt-14 md:pb-20">
        <div>
          <h1>
            <span className="block text-[38px] leading-[1.1] lg:text-[56px]">{w['4d9b430'].text}</span>
            <span className="sr-only"> – </span>
            <span className="mt-4 block font-sans text-[20px] leading-snug font-medium text-brand-deep md:text-[23px]">{w['c7af937'].text}</span>
          </h1>
          <p className="mt-4 md:text-[20px]">{w['20fdeab'].html?.replace(/<[^>]+>|🌈/g, '').trim()}.</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
            <a href="#contact" className="btn">
              {w['cbf0f2c'].text}
            </a>
            <a href={fitQuiz.path} className="link">
              האם קבוצה מתאימה לילד שלי?
            </a>
          </div>
        </div>
        <figure>
          <Img name="galila-group-smiles.jpg" alt="הילה עובדה וגלית ברנהולץ מחייכות יחד עם שלושה ילדים מהקבוצה. פני הילדים מכוסות בסמיילי" loading="eager" fetchPriority="high" sizes="(min-width: 1200px) 600px, (min-width: 768px) 50vw, 92vw" className="aspect-[4/3] w-full rounded-3xl bg-powder object-cover" />
          <figcaption className="mt-3 text-center text-base text-ink/75">הילה וגלית עם ילדים מהקבוצה. הפנים מכוסות, כדי לשמור על פרטיות הילדים.</figcaption>
        </figure>
      </section>

      {/* מה ההורה חווה, ולמה הוקמה גלילה (במקום "אודותינו") */}
      <section id="about" className="bg-sand px-5 py-10 md:py-20">
        <span id="2" />
        <div className="mx-auto grid max-w-[1100px] items-center gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-center text-[36px] leading-tight font-bold text-ink md:text-[46px]">{parentSees.title}</h2>
            <span className="divider mx-auto my-5" />
            <div className="mx-auto max-w-[480px] space-y-4">
              {parentSees.text.map((line) => (
                <p key={line}>{line}</p>
              ))}
              <p className="font-semibold">{parentSees.answer}</p>
            </div>
          </div>
          <Img name="gymnasia-walk.jpg" alt="ילדות וילדים מהקבוצה הולכים יחד בשביל, שתיים מהן יד ביד. מצולמים מהגב" loading="eager" sizes="(min-width: 768px) 530px, 100vw" className="aspect-[4/5] max-h-[560px] w-full rounded-3xl bg-powder object-cover object-[50%_70%]" />
        </div>
      </section>

      {/* סרטון ההיכרות – לכל רוחב האתר, מתחת לתפריט */}
      <section className="mx-auto max-w-[1200px] px-5 py-12 md:py-20 [&>*]:overflow-hidden [&>*]:rounded-3xl" aria-label="סרטון היכרות">
        <BannerVideo id={introVideo.id} title={introVideo.title} />
      </section>

      {/* השירותים שלנו */}
      <section id="adven" className="bg-sand px-5 py-10 md:py-20">
        <span id="3" />
        <div className="mx-auto flex max-w-[1100px] flex-col items-center">
          <h2 className="title text-center">הקבוצות שלנו</h2>
          <span className="divider my-5" />
          <p className="mb-10 max-w-[640px] text-center">מיומנויות חברתיות לילדים על הרצף, בקבוצות קטנות של עד 8 ילדים, לפי גיל.</p>

          <div className="grid w-full gap-5 md:grid-cols-2 md:gap-8">
            {areas.map((area) => (
              <article key={area.name} className="card overflow-hidden text-center">
                <Img {...placePhotos[area.name]} loading="eager" sizes="(min-width: 768px) 530px, 100vw" />
                <div className="p-5 md:p-7">
                  <h3 className="flex items-center justify-center gap-2 text-[28px] leading-tight font-bold text-ink">
                    <PinIcon className="size-6 shrink-0" />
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
                  <a href={area.page} className="btn mt-5">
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
        <div className="mx-auto max-w-[1100px] rounded-3xl bg-powder px-6 py-10 text-center md:px-12 md:py-14">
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
              <h3 className="text-[28px] leading-tight md:text-[30px] font-semibold text-brand">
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
