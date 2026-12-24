import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import App from './App'
import { loadPage } from './pageLoaders'
import { pages, resolve } from './routes'

export { redirects, site } from './config/site'

export const pageList = pages.map(({ path, title, description, image, private: isPrivate, jsonLd }) => ({ path, title, description, image, private: isPrivate, jsonLd }))

export function render(path: string) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={encodeURI(path)}>
        <App>{resolve(path)}</App>
      </StaticRouter>
    </StrictMode>,
  )
}

// עמודים ש-pageLoaders.tsx לא יודע לטעון בדפדפן, או טוען במקומם עמוד אחר (הבנייה נכשלת אם יש כאלה)
export async function missingLoaders() {
  const wrong: string[] = []
  for (const page of pages) {
    const loaded = await loadPage(page.path)
    if (loaded.type !== page.element.type) wrong.push(page.path)
  }
  return wrong
}

// שם הרכיב של כל עמוד (Home, PostPage...), כדי לדעת איזה קובץ לטעון מראש
export const pageComponent = (path: string) => (resolve(path).type as { name: string }).name
