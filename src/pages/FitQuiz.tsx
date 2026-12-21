import { Fragment, useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { QuizFlower } from "../components/Flower";
import Layout from "../components/Layout";
import { site, whatsappLink } from "../config/site";
import {
  boundaryLine,
  decide,
  diagnosisNotes,
  fitQuiz,
  humble,
  painLines,
  questions,
  results,
  UNSURE,
  type Answers,
  youngNote,
  type Question,
} from "../content/fitQuiz";

// "מה יעזור לילד שלכם למצוא חבר?" – שאלה אחת בכל פעם, ובסוף תשובה כתובה.
// הכול קורה בדפדפן של ההורה: שום תשובה לא נשמרת ולא נשלחת, אלא אם ההורה בוחר לשלוח בוואטסאפ.
export default function FitQuiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [note, setNote] = useState("");
  const top = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  // אחרי כל מעבר: הכותרת החדשה במרכז תשומת הלב, גם למי שנעזר בקורא מסך
  useEffect(() => {
    if (!moved.current) return;
    heading.current?.focus({ preventScroll: true });
    if (top.current && top.current.getBoundingClientRect().top < 0)
      top.current.scrollIntoView();
  }, [step]);

  const go = (next: number) => {
    moved.current = true;
    setStep(next);
  };

  const done = step === questions.length;
  const question = questions[step];
  const picked = (question && answers[question.id]) ?? [];

  // שאלה עם תשובה אחת עוברת הלאה לבד; בשאלה עם כמה תשובות מסמנים ולוחצים "המשך"
  const choose = (q: Question, id: string) => {
    if (!q.multi) {
      setAnswers({ ...answers, [q.id]: [id] });
      go(step + 1);
      return;
    }
    setAnswers((prev) => {
      const now = prev[q.id] ?? [];
      if (now.includes(id))
        return { ...prev, [q.id]: now.filter((x) => x !== id) };
      return {
        ...prev,
        [q.id]:
          id === UNSURE ? [UNSURE] : [...now.filter((x) => x !== UNSURE), id],
      };
    });
  };

  return (
    <Layout floatOnPhone={false} title={fitQuiz.metaTitle} contact={false}>
      <section className="bg-sand px-5 py-10 md:py-16">
        <div className="mx-auto max-w-[760px]">
          <header className="text-center">
            <h1 className="title">{fitQuiz.title}</h1>
            {!done && (
              <p className="mx-auto mt-5 max-w-[620px]">{fitQuiz.lead}</p>
            )}
            {!done && (
              <p className="mx-auto mt-2 max-w-[620px] text-base text-ink/75">
                השאלות כתובות בלשון זכר, ומתאימות גם לבנות.
              </p>
            )}
          </header>

          <div ref={top} className="card mt-8 scroll-mt-4 p-6 md:p-10">
            <QuizFlower
              lit={done ? questions.length + 1 : step}
              center={String(Math.min(step + 1, questions.length))}
              className="mx-auto mb-5 size-[112px]"
            />
            {done ? (
              <Result
                answers={answers}
                note={note}
                setNote={setNote}
                heading={heading}
                restart={() => {
                  setAnswers({});
                  setNote("");
                  go(0);
                }}
              />
            ) : (
              <>
                <p className="text-center text-base text-ink/75">
                  שאלה {step + 1} מתוך {questions.length}
                </p>
                <h2
                  id="quiz-q"
                  ref={heading}
                  tabIndex={-1}
                  className="mt-3 text-center text-[26px] outline-none leading-tight md:text-[32px]"
                >
                  {question.q}
                </h2>
                {question.multi && (
                  <p className="mt-2 text-center text-ink/75">
                    עברו על הרשימה וסמנו מה שמוכר לכם. גם תשובה אחת מספיקה.
                  </p>
                )}
                <div
                  role="group"
                  aria-labelledby="quiz-q"
                  className={`mt-6 grid gap-2.5 ${question.multi ? "md:grid-cols-2" : ""}`}
                >
                  {question.options.map((option) => {
                    const chosen = picked.includes(option.id);
                    return (
                      <Fragment key={option.id}>
                        {option.head && (
                          <p className="mt-6 text-[20px] leading-tight font-extrabold text-brand-deep first:mt-0 md:col-span-2">
                            {option.head}
                          </p>
                        )}
                        <button
                          type="button"
                          aria-pressed={chosen}
                          onClick={() => choose(question, option.id)}
                          className={`flex min-h-13 cursor-pointer items-center gap-3 rounded-xl border px-4 py-2.5 text-start leading-snug font-medium transition-colors ${chosen ? "border-brand-deep bg-powder ring-1 ring-brand-deep" : "border-brand-soft bg-white hover:bg-powder"}`}
                        >
                          {question.multi && (
                            <span
                              aria-hidden="true"
                              className={`flex size-6 shrink-0 items-center justify-center rounded-full border-2 border-ink text-sm font-extrabold ${chosen ? "bg-sun" : "bg-white"}`}
                            >
                              {chosen ? "✓" : ""}
                            </span>
                          )}
                          {option.label}
                        </button>
                      </Fragment>
                    );
                  })}
                </div>
                {question.multi && (
                  <div
                    className={`mt-6 text-center ${picked.length ? "max-md:sticky max-md:bottom-0 max-md:z-20 max-md:-mx-6 max-md:bg-white/95 max-md:py-3" : ""}`}
                  >
                    <button
                      type="button"
                      disabled={picked.length === 0}
                      onClick={() => go(step + 1)}
                      className="btn min-w-[200px] cursor-pointer disabled:cursor-not-allowed disabled:bg-powder disabled:text-ink/75"
                    >
                      {picked.length === 0 ? "סמנו לפחות תשובה אחת" : "המשך"}
                    </button>
                  </div>
                )}
                {step > 0 && (
                  <button
                    type="button"
                    onClick={() => go(step - 1)}
                    className="link mt-5 cursor-pointer"
                  >
                    חזרה לשאלה הקודמת
                  </button>
                )}
              </>
            )}
          </div>

          <p className="mx-auto mt-6 max-w-[620px] text-center text-base text-ink/75">
            התשובות שלכם לא נשמרות באתר. השאלון הוא כלי לחשיבה, ולא אבחון או
            תחליף לייעוץ מקצועי.
          </p>
        </div>
      </section>
    </Layout>
  );
}

type ResultProps = {
  answers: Answers;
  note: string;
  setNote: (value: string) => void;
  heading: React.RefObject<HTMLHeadingElement | null>;
  restart: () => void;
};

function Result({ answers, note, setNote, heading, restart }: ResultProps) {
  const id = decide(answers);
  const result = results[id];
  const chosen = (q: Question) =>
    q.options.filter((option) => answers[q.id]?.includes(option.id));
  const seen = questions.flatMap((q) =>
    chosen(q).flatMap((option) => option.seen ?? []),
  );
  // עד שלוש מחשבות, כדי לא להעמיס
  const maybe = questions
    .flatMap((q) => chosen(q).flatMap((option) => option.maybe ?? []))
    .slice(0, 3);
  const painLine = painLines[answers.pain?.[0] ?? ""];
  const diagnosisNote = diagnosisNotes[answers.diagnosis?.[0] ?? ""];
  const message = [
    "שלום, מילאתי את השאלון באתר של גלילה.",
    `הכיוון שקיבלתי: ${result.title}`,
    "",
    ...questions.map(
      (q) =>
        `${q.q} ${chosen(q)
          .map((option) => option.label)
          .join("; ")}`,
    ),
    ...(note.trim() ? ["", `חשוב לי שתדעו: ${note.trim()}`] : []),
  ].join("\n");

  return (
    <div className="space-y-6">
      <div>
        <p className="text-center font-medium text-brand-deep">
          כיוון ראשוני לחשיבה
        </p>
        <h2
          ref={heading}
          tabIndex={-1}
          className="mt-1 text-center text-[30px] leading-tight outline-none md:text-[38px]"
        >
          {result.title}
        </h2>
      </div>
      <p>{humble}</p>
      {answers.age?.includes("young") && id !== "young" && (
        <p className="rounded-2xl bg-sun/30 p-5">{youngNote}</p>
      )}
      {id !== "diagnosis" && diagnosisNote && (
        <p className="rounded-2xl bg-sun/30 p-5">{diagnosisNote}</p>
      )}
      <div>
        {painLine && <p>{painLine}</p>}
        {seen.length > 0 && (
          <details className="mt-2">
            <summary className="link cursor-pointer">לראות מה סימנתם</summary>
            <ul className="mt-2 list-disc space-y-1 ps-5">
              {seen.map((line) => (
                <li key={line}>{line}.</li>
              ))}
            </ul>
          </details>
        )}
      </div>
      {(result.behind || maybe.length > 0) && (
        <div>
          <h3 className="text-[21px]">מה יכול לעמוד מאחורי זה</h3>
          {result.behind && <p className="mt-2">{result.behind}</p>}
          {maybe.map((line) => (
            <p key={line} className="mt-2">
              {line}
            </p>
          ))}
        </div>
      )}
      <div>
        <h3 className="text-[21px]">מה כדאי לשקול</h3>
        <p className="mt-2">{result.why}</p>
        {boundaryLine(answers) && (
          <p className="mt-2">{boundaryLine(answers)}</p>
        )}
      </div>
      {result.home && (
        <div className="rounded-2xl bg-powder p-5">
          <h3 className="text-[21px]">מה אפשר לנסות בבית</h3>
          <p className="mt-2">{result.home}</p>
        </div>
      )}
      <div className="border-t border-brand-soft/60 pt-6">
        <p className="text-[21px] leading-snug font-bold">{result.cta}</p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {site.phones.map((phone) => (
            <a key={phone.href} href={phone.href} className="btn">
              <span className="block">
                {phone.short}, {phone.role}
              </span>
              <span
                dir="ltr"
                className="mt-1 block text-[21px] font-bold whitespace-nowrap"
              >
                {phone.display}
              </span>
            </a>
          ))}
        </div>
        <p className="mt-2 text-center">
          <a
            href={whatsappLink(
              "שלום, מילאתי את השאלון באתר של גלילה ואשמח לדבר.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="link"
          >
            לכתוב לנו בוואטסאפ, בלי לשלוח את התשובות
          </a>
        </p>
        {result.story && (
          <p className="text-center">
            <Link to={result.story.href} className="link">
              {result.story.text}
            </Link>
          </p>
        )}
        <div className="mt-6 border-t border-brand-soft/60 pt-6">
          <h3 className="text-[21px]">רוצים שנקרא את התשובות לפני השיחה?</h3>
          <label className="mt-3 block">
            <span className="mb-1.5 block">
              יש משהו שחשוב לכם שנדע עליו? (לא חובה)
            </span>
            <textarea
              value={note}
              onChange={(event) => setNote(event.target.value)}
              rows={3}
              className="field"
            />
          </label>
          <a
            href={whatsappLink(message)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-quiet mt-4"
          >
            שליחת התשובות בוואטסאפ
          </a>
          <p className="mt-3 text-base text-ink/75">
            הכפתור פותח הודעה מוכנה, ורק אתם מחליטים אם לשלוח אותה.
          </p>
        </div>
        <button
          type="button"
          onClick={restart}
          className="link mt-3 cursor-pointer"
        >
          למלא מחדש
        </button>
      </div>
    </div>
  );
}
