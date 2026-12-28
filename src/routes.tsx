import type { ReactElement } from 'react'
import { Navigate } from 'react-router'
import ComingSoon from './components/ComingSoon'
import { imageSrc } from './components/Img'
import { COURSES_OPEN, coursePath, courses } from './content/courses'
import { paths, redirects, site } from './config/site'
import { home } from './content'
import { cases } from './content/cases'
import { posts } from './content/posts'
import { normalizePath } from './lib/path'
import Blog, { blogMeta } from './pages/Blog'
import Cases from './pages/Cases'
import CoursePage from './pages/CoursePage'
import Courses, { coursesMeta } from './pages/Courses'
import Downloads, { downloadsMeta } from './pages/Downloads'
import FitQuiz from './pages/FitQuiz'
import { fitQuiz } from './content/fitQuizMeta'
import Guides, { guidesMeta } from './pages/Guides'
import MyCourses from './pages/MyCourses'
import { homeFaq } from './content/homeFaq'
import { faqLd, landingLd, organizationLd, postLd, sectionLd } from './seo'
import { landingPages } from './content/landing'
import LandingPage from './pages/LandingPage'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import PostPage from './pages/PostPage'
import Privacy, { privacyMeta } from './pages/Privacy'

export type Page = {
  path: string
  title: string
  description: string
  image?: string
  // עמוד אישי שלא אמור להופיע בגוגל
  private?: boolean
  // נתונים מובנים (schema.org) למנועי חיפוש ולעוזרי בינה מלאכותית – ראו src/seo.ts
  jsonLd?: object[]
  element: ReactElement
}

// כל עמודי האתר, בכתובות המקוריות שלהם. הקובץ משמש רק בזמן הבנייה; מה שהדפדפן טוען לכל עמוד: pageLoaders.tsx
export const pages: Page[] = [
  { path: '/', title: home.metaTitle, description: home.description, jsonLd: [organizationLd, faqLd(homeFaq)], element: <Home /> },
  { path: paths.blog, ...blogMeta, jsonLd: sectionLd({ type: 'Blog', name: 'בלוג להורים לילדים על הרצף', description: blogMeta.description, path: paths.blog, posts }), element: <Blog /> },
  { path: paths.cases, title: 'תיאורי מקרה מהקבוצה החברתית לילדים על הרצף | גלילה', description: cases.description, jsonLd: sectionLd({ type: 'CollectionPage', name: 'תיאורי מקרה מהקבוצה החברתית', description: cases.description, path: paths.cases }), element: <Cases /> },
  // עד שהקורסים נפתחים (COURSES_OPEN) שני העמודים מציגים חלונית "בקרוב" ולא נכנסים למפת האתר
  COURSES_OPEN
    ? { path: paths.courses, ...coursesMeta, element: <Courses /> }
    : { path: paths.courses, title: 'קורסים דיגיטליים – בקרוב | גלילה', description: 'בקרוב: קורסים דיגיטליים להורים מבית גלילה.', private: true, element: <ComingSoon /> },
  // חומרים להורדה: עד שמוגדרת כתובת השמירה (site.leadsEndpoint) העמוד לא נכנס למפת האתר ולגוגל
  { path: paths.downloads, ...downloadsMeta, private: !site.leadsEndpoint, jsonLd: sectionLd({ type: 'WebPage', name: 'חומרים להורדה בחינם', description: downloadsMeta.description, path: paths.downloads }), element: <Downloads /> },
  // השאלון להורים: האם הילד פנוי לקבוצה חברתית
  { path: fitQuiz.path, title: fitQuiz.metaTitle, description: fitQuiz.description, jsonLd: sectionLd({ type: 'WebPage', name: fitQuiz.title, description: fitQuiz.description, path: fitQuiz.path }), element: <FitQuiz /> },
  { path: paths.privacy, ...privacyMeta, element: <Privacy /> },
  // קורסים מקוונים – עד שיהיו מוכנים: "בקרוב" וטופס לעדכונים, מחוץ לגוגל
  { path: paths.guides, ...guidesMeta, private: true, element: <Guides /> },
  // עמוד לכל קורס – רק בתצוגה המקדימה של הקורסים (npm run dev:courses)
  ...(COURSES_OPEN
    ? courses.map((course) => ({ path: coursePath(course), title: `${course.title} | גלילה`, description: course.summary, element: <CoursePage course={course} /> }))
    : []),
  // אזור אישי: נוצר מראש רק עם שער הכניסה, בלי תוכן, ולא נכנס למפת האתר
  {
    path: paths.myCourses,
    title: 'הקורסים שלי | גלילה',
    description: 'אזור הצפייה להורים בקורסים הדיגיטליים של גלילה.',
    private: true,
    element: COURSES_OPEN ? <MyCourses /> : <ComingSoon />,
  },
  // עמודי הערים, מדריך המיומנויות החברתיות ועמוד הצוות
  ...landingPages.map((page) => ({ path: page.path, title: page.title, description: page.description, image: page.shareImage && imageSrc(page.shareImage), jsonLd: landingLd(page), element: <LandingPage page={page} /> })),
  ...posts.map((post) => ({
    path: `/${post.slug}/`,
    title: post.metaTitle,
    description: post.description,
    image: imageSrc(post.ogImage),
    jsonLd: postLd(post),
    element: <PostPage post={post} />,
  })),
]

export function resolve(pathname: string): ReactElement {
  const path = normalizePath(pathname)
  const page = pages.find((p) => p.path === path)
  if (page) return page.element
  if (redirects[path]) return <Navigate to={redirects[path]} replace />
  return <NotFound />
}
