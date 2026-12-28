// טעינת עמודים בדפדפן: כל עמוד מוריד רק את הקוד והתוכן שלו (עמוד הבית, למשל, לא מוריד את הכתבות).
// רשימת העמודים המלאה, עם הכותרות והנתונים לגוגל, נמצאת ב-routes.tsx ומשמשת רק בזמן הבנייה.
// עמוד חדש מוסיפים בשני המקומות; הבנייה נכשלת אם עמוד חסר כאן (scripts/prerender.mjs).
import type { ReactElement } from 'react'
import { Navigate } from 'react-router'
import { paths, redirects } from './config/site'
import { COURSES_OPEN, coursePath, courses } from './content/courses'
import { fitQuiz } from './content/fitQuizMeta'
import { normalizePath } from './lib/path'
import NotFound from './pages/NotFound'

type Loader = () => Promise<ReactElement | undefined>

const comingSoon: Loader = async () => {
  const { default: ComingSoon } = await import('./components/ComingSoon')
  return <ComingSoon />
}

const loaders: Record<string, Loader> = {
  '/': async () => {
    const { default: Home } = await import('./pages/Home')
    return <Home />
  },
  [paths.blog]: async () => {
    const { default: Blog } = await import('./pages/Blog')
    return <Blog />
  },
  [paths.cases]: async () => {
    const { default: Cases } = await import('./pages/Cases')
    return <Cases />
  },
  [paths.downloads]: async () => {
    const { default: Downloads } = await import('./pages/Downloads')
    return <Downloads />
  },
  [fitQuiz.path]: async () => {
    const { default: FitQuiz } = await import('./pages/FitQuiz')
    return <FitQuiz />
  },
  [paths.guides]: async () => {
    const { default: Guides } = await import('./pages/Guides')
    return <Guides />
  },
  [paths.privacy]: async () => {
    const { default: Privacy } = await import('./pages/Privacy')
    return <Privacy />
  },
  [paths.courses]: COURSES_OPEN
    ? async () => {
        const { default: Courses } = await import('./pages/Courses')
        return <Courses />
      }
    : comingSoon,
  [paths.myCourses]: COURSES_OPEN
    ? async () => {
        const { default: MyCourses } = await import('./pages/MyCourses')
        return <MyCourses />
      }
    : comingSoon,
}

async function loadLanding(path: string) {
  const [{ landingPages }, { default: LandingPage }] = await Promise.all([import('./content/landing'), import('./pages/LandingPage')])
  const page = landingPages.find((p) => p.path === path)
  return page && <LandingPage page={page} />
}

async function loadPost(path: string) {
  const [{ posts }, { default: PostPage }] = await Promise.all([import('./content/posts'), import('./pages/PostPage')])
  const post = posts.find((p) => `/${p.slug}/` === path)
  return post && <PostPage post={post} />
}

async function loadCourse(path: string) {
  const course = courses.find((c) => coursePath(c) === path)
  if (!COURSES_OPEN || !course) return undefined
  const { default: CoursePage } = await import('./pages/CoursePage')
  return <CoursePage course={course} />
}

export async function loadPage(pathname: string): Promise<ReactElement> {
  const path = normalizePath(pathname)
  if (loaders[path]) return (await loaders[path]()) ?? <NotFound />
  if (redirects[path]) return <Navigate to={redirects[path]} replace />
  return (await loadCourse(path)) ?? (await loadLanding(path)) ?? (await loadPost(path)) ?? <NotFound />
}
