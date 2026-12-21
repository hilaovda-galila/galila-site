// תמונת השיתוף של האתר (וואטסאפ, פייסבוק, אינסטגרם): 1200×630, מהתמונה על המדרגות בלי הכיתוב
// "Galaxy Note20 Ultra" שבפינה, עם הלוגו. הרצה: node scripts/share-image.mjs → public/images/brand/share.jpg
import sharp from 'sharp'

const W = 1200
const H = 630
const photo = await sharp('public/images/2024/12/IMG-20230523-WA0016.jpg')
  .extract({ left: 0, top: 150, width: 1600, height: 840 })
  .resize(W, H)
  .toBuffer()
const logo = await sharp('public/images/2024/12/לוגו-רקע-שקוף-2.png').trim().resize({ height: 230 }).toBuffer({ resolveWithObject: true })
const pad = 26
const cardW = logo.info.width + pad * 2
const cardH = logo.info.height + pad * 2
const card = Buffer.from(
  `<svg width="${cardW}" height="${cardH}"><rect width="${cardW}" height="${cardH}" rx="28" fill="#FFFAF8" fill-opacity="0.96"/></svg>`,
)
await sharp(photo)
  .composite([
    { input: card, top: 30, left: W - cardW - 30 },
    { input: logo.data, top: 30 + pad, left: W - cardW - 30 + pad },
  ])
  .jpeg({ quality: 84, mozjpeg: true })
  .toFile('public/images/brand/share.jpg')
console.log('public/images/brand/share.jpg')
