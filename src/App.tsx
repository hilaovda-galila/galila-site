import { useLocation } from 'react-router'
import QuizPopup from './components/QuizPopup'
import { resolve } from './routes'

export default function App() {
  const { pathname } = useLocation()
  return (
    <>
      {/* לפני העמוד: כדי שגם מי שגולש במקלדת יגיע לחלונית מיד */}
      <QuizPopup />
      {resolve(pathname)}
    </>
  )
}
