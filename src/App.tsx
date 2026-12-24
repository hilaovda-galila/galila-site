import { Suspense, type ReactNode } from 'react'
import QuizPopup from './components/QuizPopup'

export default function App({ children }: { children: ReactNode }) {
  return (
    <>
      {/* לפני העמוד: כדי שגם מי שגולש במקלדת יגיע לחלונית מיד */}
      <QuizPopup />
      <Suspense>{children}</Suspense>
    </>
  )
}
