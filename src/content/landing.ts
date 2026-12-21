// עמודי התוכן שנוספו לקידום בגוגל (אוקטובר 2026): עמוד לכל עיר, מדריך מיומנויות חברתיות ועמוד הצוות.
// התוכן נכתב רק מעובדות שכבר מופיעות באתר ונבדק מולן; התוכנית המלאה ב-seo/content-plan-2026-10.json.
import data from './landing-pages.json'

export type LandingPage = {
  path: string
  kind: 'city' | 'guide' | 'team'
  // תמונה לשיתוף ברשתות (שם הקובץ מ-images.json); בלי – תמונת המותג
  shareImage?: string
  area?: string
  title: string
  description: string
  h1: string
  subtitle: string
  intro: string
  // gallery: תמונות מהמקום (שם הקובץ מ-images.json ותיאור). רק תמונות שבהן אי אפשר לזהות את הילדים
  sections: { h2: string; html: string; gallery?: { image: string; alt: string }[] }[]
  faq: { q: string; a: string }[]
  cta: string
}

export const landingPages = data as LandingPage[]
