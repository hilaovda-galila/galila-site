// התוכן המקורי של האתר, כפי שחולץ מהארכיון. גיבוי קריא נמצא ב-content-archive/*.md
// הכתבות (posts.ts) ותיאורי המקרה (cases.ts) בקבצים נפרדים, כדי שעמוד הבית לא יוריד אותם לטלפון.
import homeJson from './home.json'

export type Block = {
  id?: string
  type: string
  level?: number
  text?: string
  html?: string
  image?: string
  alt?: string
  href?: string
  youtube?: string
  items?: { text?: string; href?: string; q?: string; a?: string }[]
}

export type Post = {
  slug: string
  title: string
  metaTitle: string
  description: string
  ogImage: string
  date: string
  dateText: string
  author: string
  blocks: Block[]
}

export type Testimonial = { text: string; name: string; title: string; image: string }

export const home = homeJson as unknown as {
  metaTitle: string
  description: string
  widgets: Record<string, Block>
  testimonials: Testimonial[]
}
