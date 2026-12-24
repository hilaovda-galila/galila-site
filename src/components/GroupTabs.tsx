import { groupFormats, groupsTogether } from '../content/groups'
import { goals, profile, withParents, workCycle, workStories } from '../content/homeStory'
import Img from './Img'
import ReadMore from './ReadMore'
import Tabs from './Tabs'

const heading = 'text-[26px] leading-tight font-bold text-ink md:text-[32px]'
const subheading = 'text-[21px] leading-tight font-extrabold'

// כל מה שהורה רוצה לדעת על הקבוצה, ברובריקות (עמוד הבית)
export default function GroupTabs() {
  return (
    <Tabs
      label="הכול על הקבוצה"
      tabs={[
        {
          label: 'איך נראה מפגש',
          content: (
            <div className="grid gap-6 md:grid-cols-[1fr_1.5fr] md:gap-9">
              <Img name="IMG_20230822_182639.jpg" alt="הילה וגלית עומדות עם ארבעה ילדים מהקבוצה מול ציורים שתלו על הגדר, מצולמים מהגב" sizes="(min-width: 768px) 400px, 100vw" className="aspect-[16/10] w-full rounded-2xl bg-powder object-cover object-center md:aspect-[4/5]" />
              <div>
                <h3 className={heading}>איך נראה מפגש</h3>
                {groupFormats.map((group, i) => (
                  <div key={group.title} className="mt-4">
                    <h4 className={subheading}>
                      {group.title} <span className="text-lg font-medium text-brand-deep">{group.ages}</span>
                    </h4>
                    {i === 0 ? (
                      <p className="mt-1">{group.text}</p>
                    ) : (
                      <ReadMore about={group.title}>
                        <p className="mt-1">{group.text}</p>
                      </ReadMore>
                    )}
                  </div>
                ))}
                <h4 className={`mt-4 ${subheading}`}>{groupsTogether.title}</h4>
                <ul className="mt-2 list-disc ps-5">
                  <li>{groupsTogether.points[0]}</li>
                </ul>
                <ReadMore about={groupsTogether.title}>
                  <ul className="mt-2 list-disc space-y-2 ps-5">
                    {groupsTogether.points.slice(1).map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </ReadMore>
              </div>
            </div>
          ),
        },
        {
          label: 'מה מתרגלים',
          hashes: ['4', '5'],
          content: (
            <>
              <h3 className={heading}>מה מתרגלים בקבוצה</h3>
              <p className="mt-3 max-w-[760px]">לכל מפגש יש שלד קבוע וצפוי, ובתוכו הילדים בוחרים את המשחקים. כשהילד יודע מה יקרה עכשיו ומה יבוא אחר כך, החרדה יורדת והקשב מתפנה ללמידה.</p>
              <dl className="mt-4 grid gap-3 md:grid-cols-2 md:gap-x-8 md:gap-y-5">
                {goals.map(([title, text]) => (
                  <div key={title}>
                    <dt className={subheading}>{title}</dt>
                    <dd className="mt-1">{text}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 max-w-[760px]">המודל שלנו אינטגרטיבי: הוא משלב עקרונות מהטיפול הפרא-רפואי, ניתוח התנהגות יישומי (ABA) וכלים מהמודל הרגשי-התנהגותי (CBT). לצד מטרות הקבוצה, לכל ילד יש גם מטרות אישיות.</p>
              <a href="/מיומנויות-חברתיות-לילדים-על-הרצף/" className="link mt-2">
                למדריך המלא להורים: מיומנויות חברתיות לילדים על הרצף
              </a>
            </>
          ),
        },
        {
          label: 'התאמה אישית לילד',
          content: (
            <>
              <h3 className={heading}>איך אנחנו מכוונות את עצמנו לכל ילד</h3>
              <p className="mt-3 max-w-[760px]">{profile.intro}</p>
              <ul className="my-4 grid gap-2 md:grid-cols-2 md:gap-3">
                {profile.questions.map((question) => (
                  <li key={question} className="flex items-center rounded-2xl bg-powder px-4 py-3 font-medium md:px-5">
                    {question}
                  </li>
                ))}
              </ul>
              <p className="max-w-[760px]">{profile.outro}</p>
            </>
          ),
        },
        {
          label: 'תקשורת עם ההורים',
          content: (
            <>
              <h3 className={heading}>התקשורת שלנו עם ההורים</h3>
              <p className="mt-3 max-w-[760px]">אתם מלווים את הילד לאורך כל החיים, ואתם יודעים עליו הכי הרבה. לכן אתם העמיתים שלנו בתהליך הלמידה שלו. אנחנו מאמינות שתמיכה של כל המעגלים סביב הילד היא המפתח להצלחה.</p>
              <div className="mt-4 grid gap-4 md:grid-cols-3 md:gap-8">
                {withParents.map((item) => (
                  <div key={item.title}>
                    <h4 className={subheading}>{item.title}</h4>
                    <p className="mt-1">{item.text}</p>
                  </div>
                ))}
              </div>
            </>
          ),
        },
        {
          label: 'איך אנחנו עובדות',
          content: (
            <>
              <h3 className={heading}>איך אנחנו עובדות</h3>
              <div className="mt-4 grid gap-5 md:grid-cols-3 md:gap-8">
                {workCycle.map((stage, i) => (
                  <div key={stage.title}>
                    <h4 className={subheading}>{stage.title}</h4>
                    <ul className="mt-2 list-disc ps-5">
                      {/* "בזמן המפגש" פתוח בשתי נקודות: הילדים מחליטים, ואנחנו פועלות כל הזמן */}
                      {stage.points.slice(0, i === 1 ? 2 : 1).map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                    <ReadMore about={stage.title}>
                      <ul className="mt-2 list-disc space-y-2 ps-5">
                        {stage.points.slice(i === 1 ? 2 : 1).map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </ReadMore>
                  </div>
                ))}
              </div>
            </>
          ),
        },
        {
          label: 'סיפורים מהקבוצה',
          content: (
            <>
              <h3 className={heading}>וכשמשהו לא עובד, חושבות מחדש</h3>
              <div className="mt-4 grid gap-5 md:grid-cols-3 md:gap-8">
                {workStories.map((item) => (
                  <article key={item.name}>
                    <h4 className={subheading}>{item.name}</h4>
                    <p className="mt-2">
                      <strong className="text-brand-deep">מה ראינו: </strong>
                      {item.saw}
                    </p>
                    <ReadMore about={item.name}>
                      <p className="mt-2">
                        <strong className="text-brand-deep">מה חשבנו שעומד מאחורי זה: </strong>
                        {item.thought}
                      </p>
                      <p className="mt-2">
                        <strong className="text-brand-deep">מה עשינו: </strong>
                        {item.did}
                      </p>
                      {item.story && (
                        <a href={`/גלילה-קבוצות-חברתיות-2/#story-${item.story}`} className="link">
                          לסיפור המלא<span className="sr-only">: {item.name}</span>
                        </a>
                      )}
                    </ReadMore>
                  </article>
                ))}
              </div>
              <p className="mt-4 text-base text-ink/75">השמות בדויים, ופרטים שונו כדי לשמור על פרטיות הילדים.</p>
            </>
          ),
        },
      ]}
    />
  )
}
