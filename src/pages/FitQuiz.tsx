import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import Layout from '../components/Layout'
import { site, whatsappLink } from '../config/site'
import { decide, fitQuiz, painLines, questions, results, type Answers } from '../content/fitQuiz'

// "מה יעזור לילד שלכם למצוא חבר?" – שאלה אחת בכל פעם, ובסוף תשובה כתובה.
// הכול קורה בדפדפן של ההורה: שום תשובה לא נשמרת ולא נשלחת, אלא אם ההורה בוחר לשלוח בוואטסאפ.
export default function FitQuiz() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Answers>({})
  const [note, setNote] = useState('')
  const top = useRef<HTMLDivElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const moved = useRef(false)

  // אחרי כל מעבר: הכותרת החדשה במרכז תשומת הלב, גם למי שנעזר בקורא מסך
  useEffect(() => {
    if (!moved.current) return
    heading.current?.focus({ preventScroll: true })
    if (top.current && top.current.getBoundingClientRect().top < 0) top.current.scrollIntoView()
  }, [step])

  const go = (next: number) => {
    moved.current = true
    setStep(next)
  }

  const done = step === questions.length
  const question = questions[step]

  return (
    <Layout title={fitQuiz.metaTitle} contact={false}>
      <section className="bg-sand px-5 py-10 md:py-16">
        <div className="mx-auto max-w-[760px]">
          <header className="text-center">
            <h1 className="title">{fitQuiz.title}</h1>
            {!done && <p className="mx-auto mt-5 max-w-[620px]">{fitQuiz.lead}</p>}
          </header>

          <div ref={top} className="card mt-8 scroll-mt-4 p-6 md:p-10">
            {done ? (
              <Result answers={answers} note={note} setNote={setNote} heading={heading} restart={() => { setAnswers({}); setNote(''); go(0) }} />
            ) : (
              <>
                <p className="text-base text-ink/75">
                  שאלה {step + 1} מתוך {questions.length}
                </p>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-powder" aria-hidden="true">
                  <div className="h-full rounded-full bg-brand transition-[width] duration-300" style={{ width: `${((step + 1) / questions.length) * 100}%` }} />
                </div>
                <h2 id="quiz-q" ref={heading} tabIndex={-1} className="mt-6 text-[26px] leading-tight md:text-[32px]">
                  {question.q}
                </h2>
                {question.hint && <p className="mt-2 text-ink/75">{question.hint}</p>}
                <div role="group" aria-labelledby="quiz-q" className="mt-6 grid gap-3">
                  {question.options.map((option, i) => {
                    const chosen = answers[question.id] === i
                    return (
                      <button
                        key={option.label}
                        type="button"
                        aria-pressed={chosen}
                        onClick={() => {
                          setAnswers({ ...answers, [question.id]: i })
                          go(step + 1)
                        }}
                        className={`min-h-14 cursor-pointer rounded-xl border px-5 py-3 text-start font-medium transition-colors ${chosen ? 'border-brand bg-powder' : 'border-brand-soft bg-white hover:border-brand hover:bg-powder'}`}
                      >
                        {option.label}
                      </button>
                    )
                  })}
                </div>
                {step > 0 && (
                  <button type="button" onClick={() => go(step - 1)} className="link mt-5 cursor-pointer">
                    חזרה לשאלה הקודמת
                  </button>
                )}
              </>
            )}
          </div>

          <p className="mx-auto mt-6 max-w-[620px] text-center text-base text-ink/75">
            התשובות שלכם לא נשמרות באתר. השאלון הוא כלי לחשיבה, ולא אבחון או תחליף לייעוץ מקצועי. הוא מנוסח בלשון זכר, ומתאים גם לבנות.
          </p>
        </div>
      </section>
    </Layout>
  )
}

type ResultProps = {
  answers: Answers
  note: string
  setNote: (value: string) => void
  heading: React.RefObject<HTMLHeadingElement | null>
  restart: () => void
}

function Result({ answers, note, setNote, heading, restart }: ResultProps) {
  const result = results[decide(answers)]
  const seen = questions.flatMap((q) => q.options[answers[q.id] ?? -1]?.seen ?? [])
  const message = [
    'שלום, מילאתי את השאלון באתר של גלילה.',
    `התשובה שקיבלתי: ${result.title}`,
    '',
    ...questions.map((q) => `${q.q} ${q.options[answers[q.id] ?? -1]?.label ?? ''}`),
    ...(note.trim() ? ['', `חשוב לי שתדעו: ${note.trim()}`] : []),
  ].join('\n')

  return (
    <div className="space-y-6">
      <div>
        <p className="font-medium text-brand-deep">התשובה שלנו</p>
        <h2 ref={heading} tabIndex={-1} className="mt-1 text-[30px] leading-tight md:text-[38px]">
          {result.title}
        </h2>
      </div>
      <div>
        <h3 className="text-[21px]">מה סיפרתם לנו</h3>
        <ul className="mt-2 list-disc space-y-1 ps-5">
          {seen.map((line) => (
            <li key={line}>{line}.</li>
          ))}
        </ul>
        {answers.pain !== undefined && <p className="mt-3">{painLines[answers.pain]}</p>}
      </div>
      <div>
        <h3 className="text-[21px]">מה אולי עומד מאחורי זה</h3>
        <p className="mt-2">{result.behind}</p>
      </div>
      <div>
        <h3 className="text-[21px]">מה מתאים לו עכשיו, ולמה</h3>
        <p className="mt-2">{result.why}</p>
      </div>
      <div className="rounded-2xl bg-powder p-5">
        <h3 className="text-[21px]">מה אפשר לנסות כבר השבוע</h3>
        <p className="mt-2">{result.home}</p>
      </div>
      {result.story && (
        <Link to={result.story.href} className="link">
          {result.story.text}
        </Link>
      )}
      <div className="border-t border-brand-soft/60 pt-6">
        <p>{result.cta}</p>
        <label className="mt-4 block">
          <span className="mb-1.5 block font-medium">יש משהו שחשוב לכם שנדע עליו? (לא חובה)</span>
          <textarea value={note} onChange={(event) => setNote(event.target.value)} rows={3} className="field" />
        </label>
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className="btn">
            שליחת התשובות אלינו בוואטסאפ
          </a>
          {site.phones.map((phone) => (
            <a key={phone.href} href={phone.href} className="link">
              {phone.short}, {phone.role}:&nbsp;<span dir="ltr">{phone.display}</span>
            </a>
          ))}
        </div>
        <p className="mt-3 text-base text-ink/75">הכפתור פותח הודעה מוכנה, ורק אתם מחליטים אם לשלוח אותה.</p>
        <button type="button" onClick={restart} className="link mt-3 cursor-pointer">
          למלא מחדש
        </button>
      </div>
    </div>
  )
}
