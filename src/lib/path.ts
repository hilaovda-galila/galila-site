export function normalizePath(pathname: string) {
  let path = pathname
  try {
    path = decodeURIComponent(pathname)
  } catch {
    // נתיב עם קידוד שגוי נשאר כמו שהוא
  }
  return path.endsWith('/') ? path : `${path}/`
}
