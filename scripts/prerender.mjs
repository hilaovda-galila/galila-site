// יוצר קובץ HTML מוכן לכל עמוד (טוב ל-SEO ולטעינה מהירה), וגם sitemap.xml.
// רץ אחרי vite build ו-vite build --ssr (ראו "build" ב-package.json).
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const root = path.resolve(import.meta.dirname, '..')
const dist = path.join(root, 'dist')
const serverDir = path.join(root, 'dist-server')

const { render, pageList, site, redirects, missingLoaders, pageComponent } = await import(pathToFileURL(path.join(serverDir, 'entry-server.js')).href)
// קובצי הגופן העברי נטענים מראש, יחד עם העמוד – כך הטקסט מוצג מיד ב-Rubik ולא "קופץ" כשהגופן מגיע
const fontPreloads = (await readdir(path.join(dist, 'assets')))
  .filter((f) => /^(rubik-hebrew-[4568]00)-normal-.*\.woff2$/.test(f))
  .map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />`)
  .join('\n    ')
const template = (await readFile(path.join(dist, 'index.html'), 'utf8')).replace('</head>', () => `  ${fontPreloads}\n  </head>`)

const noLoader = await missingLoaders()
if (noLoader.length) {
  console.error(`src/pageLoaders.tsx: חסר או שגוי עבור ${noLoader.join(', ')}`)
  process.exit(1)
}

// הקוד והתוכן של כל עמוד מתחילים לרדת יחד עם ה-HTML, ולא רק אחרי שהקובץ הראשי רץ
const manifest = JSON.parse(await readFile(path.join(dist, '.vite', 'manifest.json'), 'utf8'))
const entryFile = Object.values(manifest).find((item) => item.isEntry).file
function chunkFiles(key, seen = new Set()) {
  const item = manifest[key]
  if (!item) throw new Error(`אין קובץ בנייה עבור ${key}`)
  if (seen.has(item.file)) return seen
  seen.add(item.file)
  item.imports?.forEach((next) => chunkFiles(next, seen))
  return seen
}
function pagePreloads(pagePath) {
  const name = pageComponent(pagePath)
  const keys = [name === 'ComingSoon' ? 'src/components/ComingSoon.tsx' : `src/pages/${name}.tsx`]
  if (name === 'LandingPage') keys.push('src/content/landing.ts')
  return [...new Set(keys.flatMap((key) => [...chunkFiles(key)]))]
    .filter((file) => file !== entryFile)
    .map((file) => `<link rel="modulepreload" crossorigin href="/${file}" />`)
}

const escape = (s = '') => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const absolute = (p) => site.url + encodeURI(p)

// כל הפניה מ-src/config/site.ts חייבת להופיע גם ב-vercel.json, שם היא הפניה אמיתית מהשרת (301)
const vercelConfig = JSON.parse(await readFile(path.join(root, 'vercel.json'), 'utf8'))
const serverRedirects = new Set((vercelConfig.redirects ?? []).map((r) => decodeURI(r.source)))
const missing = Object.keys(redirects).filter((from) => !serverRedirects.has(from))
if (missing.length) {
  console.error(`vercel.json חסרות הפניות עבור: ${missing.join(', ')}`)
  process.exit(1)
}

const SHARE_IMAGE = '/images/brand/share.jpg'

for (const page of pageList) {
  const head = [
    `<title>${escape(page.title)}</title>`,
    `<meta name="description" content="${escape(page.description)}" />`,
    `<link rel="canonical" href="${absolute(page.path)}" />`,
    `<meta property="og:title" content="${escape(page.title)}" />`,
    `<meta property="og:description" content="${escape(page.description)}" />`,
    `<meta property="og:url" content="${absolute(page.path)}" />`,
    // תמונה לשיתוף בוואטסאפ, בפייסבוק ובאינסטגרם. עמוד בלי תמונה משלו מקבל את תמונת המותג (scripts/share-image.mjs)
    `<meta property="og:image" content="${site.url}${encodeURI(page.image ?? SHARE_IMAGE)}" />`,
    ...(page.image ? [] : ['<meta property="og:image:width" content="1200" />', '<meta property="og:image:height" content="630" />']),
    '<meta property="og:type" content="website" />',
    '<meta property="og:locale" content="he_IL" />',
    '<meta property="og:site_name" content="גלילה – קבוצות חברתיות" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    ...pagePreloads(page.path),
    page.private ? '<meta name="robots" content="noindex" />' : '',
    // נתונים מובנים: "<" מוחלף כדי שהטקסט לא יוכל לסגור את תגית הסקריפט
    ...(page.jsonLd ?? []).map((data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`),
  ]
    .filter(Boolean)
    .join('\n    ')

  // פונקציות החלפה, כדי שסימן $ בתוכן לא יפורש כהוראת החלפה
  const html = template
    .replace(/<title>[\s\S]*?<\/title>/, () => head)
    .replace('<div id="root"></div>', () => `<div id="root">${render(page.path)}</div>`)

  const dir = path.join(dist, ...page.path.split('/').filter(Boolean))
  await mkdir(dir, { recursive: true })
  await writeFile(path.join(dir, 'index.html'), html)
}

// עמוד "לא נמצא": Vercel מגיש אותו לכל כתובת שלא קיימת, עם סטטוס 404 אמיתי (ולא "תקין"), כך שגוגל
// מבין שהעמוד לא קיים – חשוב במיוחד לעמודי הספאם שנשארו בגוגל מהפריצה לאתר הישן
const notFoundHtml = template
  .replace(/<title>[\s\S]*?<\/title>/, () => `<title>העמוד לא נמצא | גלילה</title>\n    <meta name="robots" content="noindex" />`)
  .replace('<div id="root"></div>', () => `<div id="root">${render('/this-page-does-not-exist/')}</div>`)
await writeFile(path.join(dist, '404.html'), notFoundHtml)

const urls = pageList.filter((p) => !p.private).map((p) => `  <url><loc>${absolute(p.path)}</loc></url>`).join('\n')
await writeFile(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
)
await writeFile(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`)

// llms.txt: תקציר קריא של האתר לעוזרי בינה מלאכותית – מי אנחנו, פרטי קשר ורשימת העמודים עם תיאור
const publicPages = pageList.filter((p) => !p.private)
const isPost = (p) => p.jsonLd?.some((data) => data['@type'] === 'Article')
const line = (p) => `- [${p.title}](${absolute(p.path)}): ${p.description}`
const org = pageList[0].jsonLd?.[0]
await writeFile(
  path.join(dist, 'llms.txt'),
  [
    `# ${org?.name ?? site.name}`,
    '',
    `> ${org?.description ?? ''}`,
    '',
    `- אתר: ${site.url}/`,
    `- טלפון: ${site.phoneDisplay}`,
    `- אימייל: ${site.email}`,
    ...(org?.location ?? []).map((place) => `- מיקום: ${place.name} (${place.address.streetAddress}, ${place.address.addressLocality})`),
    '',
    '## עמודים',
    '',
    ...publicPages.filter((p) => !isPost(p)).map(line),
    '',
    '## מאמרים להורים',
    '',
    ...publicPages.filter(isPost).map(line),
    '',
  ].join('\n'),
)

// .htaccess לאחסון ב-JetServer (LiteSpeed/Apache): כתובת אחת עם www, ההפניות מ-site.ts כ-301 אמיתי,
// ועמוד "לא נמצא" עם סטטוס 404. ההגדרות המקבילות ל-Vercel נמצאות ב-vercel.json.
const host = new URL(site.url).host
const reEscape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const redirectRules = Object.entries(redirects).map(
  ([from, to]) => `  RewriteRule ^${reEscape(from.replace(/^\/|\/$/g, ''))}/?$ ${encodeURI(to)} [R=301,L,NE]`,
)
await writeFile(
  path.join(dist, '.htaccess'),
  [
    '# נוצר אוטומטית ב-scripts/prerender.mjs – לא לערוך ידנית',
    'Options -Indexes',
    'DirectoryIndex index.html',
    'AddDefaultCharset UTF-8',
    'ErrorDocument 404 /404.html',
    '',
    '<IfModule mod_rewrite.c>',
    '  RewriteEngine On',
    `  RewriteCond %{HTTP_HOST} ^${reEscape(host.replace(/^www\./, ''))}$ [NC]`,
    `  RewriteRule ^ https://${host}%{REQUEST_URI} [R=301,L,NE]`,
    ...redirectRules,
    '</IfModule>',
    '',
    '# קבצי JS/CSS של הבנייה (שם ייחודי) נשמרים בדפדפן לשנה; עמודי HTML נבדקים מחדש בכל כניסה',
    '<IfModule mod_headers.c>',
    '  <FilesMatch "\\.(js|css)$">',
    '    Header set Cache-Control "public, max-age=31536000, immutable"',
    '  </FilesMatch>',
    '  <FilesMatch "\\.html$">',
    '    Header set Cache-Control "no-cache"',
    '  </FilesMatch>',
    '</IfModule>',
    '',
  ].join('\n'),
)
// הקבצים להורדה לא נכנסים לחיפוש בגוגל
await writeFile(
  path.join(dist, 'downloads', '.htaccess'),
  '<IfModule mod_headers.c>\n  Header set X-Robots-Tag "noindex"\n</IfModule>\n',
)

await rm(path.join(dist, '.vite'), { recursive: true, force: true })
await rm(serverDir, { recursive: true, force: true })
console.log(`Prerendered ${pageList.length} pages`)
