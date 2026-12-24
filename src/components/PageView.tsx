import { use, type ReactElement } from 'react'
import { useLocation } from 'react-router'
import { normalizePath } from '../lib/path'
import { loadPage } from '../pageLoaders'

const ready = new Map<string, ReactElement>()
const loading = new Map<string, Promise<ReactElement>>()

export function preparePage(pathname: string): Promise<ReactElement> {
  const path = normalizePath(pathname)
  let page = loading.get(path)
  if (!page) {
    page = loadPage(path).then((element) => {
      ready.set(path, element)
      return element
    })
    loading.set(path, page)
  }
  return page
}

// הקובץ לא ירד (למשל עלתה גרסה חדשה של האתר בזמן הגלישה): טוענים את העמוד מחדש מהשרת
const reloading = new Promise<ReactElement>(() => {})
const forView = new Map<string, Promise<ReactElement>>()
function pageOrReload(path: string) {
  let page = forView.get(path)
  if (!page) {
    page = preparePage(path).catch(() => {
      window.location.reload()
      return reloading
    })
    forView.set(path, page)
  }
  return page
}

// העמוד לפי הכתובת. במעבר בין עמודים העמוד הקודם נשאר על המסך עד שהבא מוכן
export default function PageView() {
  const path = normalizePath(useLocation().pathname)
  return ready.get(path) ?? use(pageOrReload(path))
}
