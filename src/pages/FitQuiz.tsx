import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { QuizFlower } from '../components/Flower'
import Layout from '../components/Layout'
import { site, whatsappLink } from '../config/site'
import { decide, diagnosisNotes, fitQuiz, isHurting, painLines, questions, results, safetyNote, type Answers } from '../content/fitQuiz'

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
            {!done && <p className="mx-auto mt-2 max-w-[620px] text-base text-ink/75">השאלות כתובות בלשון זכר, ומתאימות גם לבנות.</p>}
          </header>

          <div ref={top} className="card mt-8 scroll-mt-4 p-6 md:p-10">
            <QuizFlower lit={done ? questions.length + 1 : step} center={String(Math.min(step + 1, questions.length))} className="mx-auto mb-5 size-[112px]" />
            {done ? (
              <Result answers={answers} note={note} setNote={setNote} heading={heading} restart={() => { setAnswers({}); setNote(''); go(0) }} />
            ) : (
              <>
                <p className="text-center text-base text-ink/75">
                  שאלה {step + 1} מתוך {questions.length}
                </p>
                <h2 id="quiz-q" ref={heading} tabIndex={-1} className="mt-3 text-center text-[26px] leading-tight md:text-[32px]">
                  {question.q}
                </h2>
                {question.hint && <p className="mt-2 text-center text-ink/75">{question.hint}</p>}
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
                        className={`min-h-14 cursor-pointer rounded-xl border px-5 py-3 text-start font-medium transition-colors ${chosen ? 'border-brand-deep bg-powder' : 'border-brand bg-white hover:bg-powder'}`}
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
            התשובות שלכם לא נשמרות באתר. השאלון הוא כלי לחשיבה, ולא אבחון או תחליף לייעוץ מקצועי.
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
    `הכיוון שקיבלתי: ${result.title}`,
    '',
    ...questions.map((q) => `${q.q} ${q.options[answers[q.id] ?? -1]?.label ?? ''}`),
    ...(note.trim() ? ['', `חשוב לי שתדעו: ${note.trim()}`] : []),
  ].join('\n')

  return (
    <div className="space-y-6">
      <div>
        <p className="font-medium text-brand-deep">כיוון ראשוני לחשיבה</p>
        <h2 ref={heading} tabIndex={-1} className="mt-1 text-[30px] leading-tight md:text-[38px]">
          {result.title}
        </h2>
      </div>
      {isHurting(answers) && <p className="rounded-2xl border-2 border-brand-deep bg-white p-5 font-medium">{safetyNote}</p>}
      {decide(answers) !== 'diagnosis' && diagnosisNotes[answers.diagnosis ?? 0] && (
        <p className="rounded-2xl bg-sun/30 p-5">{diagnosisNotes[answers.diagnosis ?? 0]}</p>
      )}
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
        <h3 className="text-[21px]">מה נראה לנו שיכול להתאים עכשיו, ולמה</h3>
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
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {site.phones.map((phone) => (
            <a key={phone.href} href={phone.href} className="btn">
              <span className="block">
                {phone.short}, {phone.role}
              </span>
              <span dir="ltr" className="mt-1 block text-[21px] font-bold whitespace-nowrap">
                {phone.display}
              </span>
            </a>
          ))}
        </div>
        <p className="mt-2 text-center">
          <a href={whatsappLink('שלום, מילאתי את השאלון באתר של גלילה ואשמח לדבר.')} target="_blank" rel="noopener noreferrer" className="link">
            לכתוב לנו בוואטסאפ, בלי לשלוח את התשובות
          </a>
        </p>
        <div className="mt-6 border-t border-brand-soft/60 pt-6">
          <h3 className="text-[21px]">רוצים שנקרא את התשובות לפני השיחה?</h3>
          <label className="mt-3 block">
            <span className="mb-1.5 block">יש משהו שחשוב לכם שנדע עליו? (לא חובה)</span>
            <textarea value={note} onChange={(event) => setNote(event.target.value)} rows={3} className="field" />
          </label>
          <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className="btn-quiet mt-4">
            שליחת התשובות בוואטסאפ
          </a>
          <p className="mt-3 text-base text-ink/75">הכפתור פותח הודעה מוכנה, ורק אתם מחליטים אם לשלוח אותה.</p>
        </div>
        <button type="button" onClick={restart} className="link mt-3 cursor-pointer">
          למלא מחדש
        </button>
      </div>
    </div>
  )
}
