import { useSyncExternalStore } from 'react'
import { api, BACKEND, getToken } from './api'
import type { L } from './i18n'
import { branches as seedBranches, doctor as seedDoctor, generalFaqs, stats as seedStats, surgeries as baseSurgeries, type Surgery } from '../content/site'
import { extraSurgeries } from '../content/surgeries-extra'
import { seedVideos } from '../content/videos'
import { stockPhotos, STOCK_VERSION, realPhotoKeys } from '../content/stock'
import { guideSeed, articleSeed } from '../content/guide-articles'
import { aftercareSeed } from '../content/aftercare'
import { scheduledArticles } from '../content/articles-scheduled'
import { cairoToday, isScheduled } from './schedule'
import { finalYa } from './arabic'
import { procedureFaqs } from '../content/procedure-faqs'
import { contactSeed, doctorExtra, faqCategorySeed, generalFaqCategory, moreGeneralFaqs, type SocialPlatform } from '../content/about-contact'
export type { SocialPlatform }

/**
 * Website content store (CMS), edited from Dashboard → Website.
 * With the Laravel backend (VITE_BACKEND=1): loaded from /api/content (MySQL tables), and each edit is sent
 * to the REST API (/api/admin/procedures/{id}, /api/admin/settings/doctor…), so changes publish for every visitor. Without it (GitHub Pages demo): kept in this browser's localStorage.
 */

export type MediaItem = { id: string; name: string; src: string; alt: L; enabled: boolean; createdAt: string; stock?: boolean; stockKey?: string }
export type QA = { id: string; q: L; a: L; enabled: boolean; category?: string }
export type FaqCategory = { id: string; name: L; enabled: boolean }
export type Social = { id: string; platform: SocialPlatform; label: string; url: string; enabled: boolean }
export type CmsContact = { email: string; website: string; whatsapp: string; showEmail: boolean; showWebsite: boolean; showWhatsapp: boolean }
export type TitledText = { t: L; d: L }
/** Automatic import from the doctor's channel (YouTube Data API v3). */
export type YouTubeSync = { channel: string; apiKey: string; autoShow: boolean; lastSync: string | null; lastError: string | null }
export type Video = { id: string; title: L; url: string; views: string; featured: boolean; enabled: boolean; viewCount?: number; published?: string }
/**
 * The doctor's second channel (detailed operation videos, meant for adults and doctors). Synced to its own list and page;
 * the page stays off until the doctor decides to show it (Dec 5 2026).
 */
export type SurgicalChannel = { channel: string; show: boolean; lastSync: string | null; lastError: string | null; videos: Video[] }
export const SURGICAL_CHANNEL = 'UCdWZ0S-tASZwoW0sj5NNSHw'
/** One section of the "Before your visit" guide. Items are one per line. */
export type GuideSection = { id: string; title: L; items: L; enabled: boolean }
/** A short article for parents. Body uses "## " lines for headings and blank lines between paragraphs. */
export type Article = { id: string; slug: string; title: L; excerpt: L; body: L; image: string | null; procedure: string; date: string; enabled: boolean }
/** Visitor analytics. IDs are public (they appear in every page's code), so they are fine to store here. */
export type Tracking = { ga4: string; pixel: string; askConsent: boolean }
export type Milestone = { year: string; t: L; d: L }
export type CmsSurgery = Omit<Surgery, 'faqs'> & { id: string; enabled: boolean; image: string | null; video: string; faqs: QA[] }
export type CmsBranch = (typeof seedBranches)[number] & { enabled: boolean; image: string | null }
export type CmsStat = { id: string; value: number; suffix: string; label: L; enabled: boolean; source?: 'google' }
export type GoogleReview = { id: string; author: string; photo: string; rating: number; text: string; lang: string; time: string; when: string; hidden: boolean }
/** Live rating and reviews from the clinic's Google Business listing (Places API). */
export type GoogleSync = { placeId: string; placeName: string; apiKey: string; rating: number | null; count: number | null; mapsUrl: string; reviews: GoogleReview[]; lastSync: string | null; lastError: string | null }
export type CmsDoctor = { name: L; title: L; promise: L; bio: L; highlights: L[]; portrait: string | null; heroImage: string | null; quote: L; story: L; values: TitledText[]; timeline: Milestone[]; aboutImage: string | null }

export interface ContentDB {
  version: 1
  doctor: CmsDoctor
  surgeries: CmsSurgery[]
  faqs: QA[]
  faqCategories: FaqCategory[]
  contact: CmsContact
  socials: Social[]
  videos: Video[]
  youtube: YouTubeSync
  surgical: SurgicalChannel
  google: GoogleSync
  guide: GuideSection[]
  /** "After circumcision" home-care page and sheet. Same shape as the guide; the last section is the warning list. */
  aftercare: GuideSection[]
  tracking: Tracking
  articles: Article[]
  branches: CmsBranch[]
  stats: CmsStat[]
  media: MediaItem[]
  /** Set once the sample stock photos were offered to this browser, so removing them sticks. */
  stockApplied?: boolean
  stockVersion?: number
  /** Built-in copy updates already applied to this saved content (1 = full procedure answers + new articles). */
  contentRev?: number
}

const KEY = 'ks-content-v1'
export const uid = () => Math.random().toString(36).slice(2, 10)

function seed(): ContentDB {
  const qa = (x: { q: L; a: L }): QA => ({ id: uid(), q: x.q, a: x.a, enabled: true })
  const cats: FaqCategory[] = faqCategorySeed.map(c => ({ id: c.key, name: c.name, enabled: true }))
  const catId = (k: string) => cats.find(c => c.id === k)?.id
  return withStock({
    version: 1,
    doctor: {
      ...seedDoctor,
      bio: {
        ar: 'أستاذ جراحة الأطفال وحديثى الولادة بجامعة القاهرة، بخبرة 17 سنة وأكتر من 1500 عملية متقدمة وأكتر من 30 بحث علمى منشور، وقناة بيتعلم منها أكتر من 100 ألف أب وأم.',
        en: 'Professor of pediatric and neonatal surgery at Cairo University, with 17 years of experience, more than 1,500 advanced operations, more than 30 published papers, and a channel more than 100,000 parents learn from.',
      },
      highlights: [
        { ar: '+17 سنة فى جراحة الأطفال وحديثى الولادة', en: '17+ years in pediatric & neonatal surgery' },
        { ar: 'أكتر من 1500 عملية متقدمة', en: '1,500+ advanced operations' },
        { ar: 'أكتر من 30 بحث علمى منشور', en: '30+ published research papers' },
        { ar: 'فرعين: التجمع الخامس والجيزة', en: 'Two branches: New Cairo and Giza' },
      ],
      portrait: null,
      heroImage: null,
      aboutImage: null,
      ...doctorExtra,
    },
    surgeries: [...baseSurgeries, ...extraSurgeries].map(s => ({ ...s, id: uid(), enabled: true, image: null, video: '', faqs: (procedureFaqs[s.slug] ?? s.faqs).map(qa) })),
    faqCategories: cats,
    faqs: [
      ...generalFaqs.map((f, i) => ({ ...qa(f), category: catId(generalFaqCategory[i]) })),
      ...moreGeneralFaqs.map(f => ({ ...qa(f), category: catId(f.cat) })),
    ],
    contact: { email: contactSeed.email, website: contactSeed.website, whatsapp: contactSeed.whatsapp, showEmail: false, showWebsite: true, showWhatsapp: true },
    socials: contactSeed.socials.map(x => ({ ...x, id: uid(), enabled: true })),
    videos: seedVideos,
    youtube: { channel: 'UCmHqUf0vI7lohE_7NbLd3DA', apiKey: '', autoShow: false, lastSync: null, lastError: null },
    surgical: { channel: SURGICAL_CHANNEL, show: true, lastSync: null, lastError: null, videos: [] },
    tracking: { ga4: '', pixel: '', askConsent: true },
    google: { placeId: '', placeName: '', apiKey: '', rating: null, count: null, mapsUrl: '', reviews: [], lastSync: null, lastError: null },
    guide: guideSeed.map(g => ({ ...g, id: uid(), enabled: true })),
    aftercare: aftercareSeed.map(g => ({ ...g, id: uid(), enabled: true })),
    articles: [
      // newest first, so each scheduled article lands at the top of the list on its day
      ...[...scheduledArticles].sort((a, b) => b.date.localeCompare(a.date)).map(a => ({ ...a, id: uid(), image: null, procedure: a.procedure ?? '', enabled: true })),
      ...articleSeed.map((a, i) => ({ ...a, id: uid(), image: null, procedure: a.procedure ?? '', date: new Date(Date.UTC(2026, 10, 20 - i)).toISOString().slice(0, 10), enabled: true })),
    ],
    branches: seedBranches.map(b => ({ ...b, enabled: true, image: null })),
    stats: seedStats.map(s => ({ ...s, id: uid(), enabled: true })),
    media: [],
    contentRev: CONTENT_REV,
  })
}

/** Swap the early placeholder social links for the doctor's real accounts, and add any platform that is missing. */
function withRealSocials(saved: Social[], real: Social[]): Social[] {
  const placeholder = (u: string) => !u || /^https:\/\/(www\.|maps\.)?[a-z]+\.com\/?$/.test(u) || u.includes('@dr.khaledsalah3930')
  const out = saved.map(x => { const r = real.find(y => y.platform === x.platform); return r && placeholder(x.url) ? { ...x, url: r.url } : x })
  for (const r of real) if (!out.some(x => x.platform === r.platform)) out.push(r)
  return out
}

/** Swap the early placeholder branch details (numbers, "to confirm" addresses, Manial) for the confirmed ones. */
function withRealBranch(b: CmsBranch, real?: CmsBranch): CmsBranch {
  if (!real) return b
  const placeholder = /^20100000000\d$/.test(b.whatsapp) || b.address.ar.includes('يتأكد') || b.name.ar.includes('المنيل')
  if (!placeholder) return b
  const { name, area, address, whatsapp, phone, map, lat, lng, serves } = real
  return { ...b, name, area, address, whatsapp, phone, map, lat, lng, serves }
}

/** Removes sample photos that are no longer in the stock list and clears the slots that used them. */
function pruneStock(d: ContentDB, all = false): ContentDB {
  const current = new Set(stockPhotos.map(p => p.key))
  const gone = new Set(d.media.filter(m => m.stock && ((all && !realPhotoKeys.has(m.stockKey ?? '')) || !current.has(m.stockKey ?? ''))).map(m => m.id))
  if (!gone.size) return d
  const keep = (id: string | null) => (id && gone.has(id) ? null : id)
  return {
    ...d, media: d.media.filter(m => !gone.has(m.id)),
    doctor: { ...d.doctor, portrait: keep(d.doctor.portrait), heroImage: keep(d.doctor.heroImage), aboutImage: keep(d.doctor.aboutImage) },
    branches: d.branches.map(b => ({ ...b, image: keep(b.image) })),
    surgeries: d.surgeries.map(x => ({ ...x, image: keep(x.image) })),
    articles: d.articles.map(a => ({ ...a, image: keep(a.image) })),
  }
}

/** Adds the sample illustrations to the library and puts each in its slot if that slot is empty. */
function withStock(input: ContentDB): ContentDB {
  const d = pruneStock(input)
  const now = new Date().toISOString()
  const have = new Set(d.media.filter(m => m.stock).map(m => m.stockKey))
  const add: MediaItem[] = stockPhotos.filter(p => !have.has(p.key)).map(p => ({ id: uid(), name: p.key, src: p.src, alt: p.alt, enabled: true, createdAt: now, stock: true, stockKey: p.key }))
  const media = [...d.media, ...add]
  const idFor = (target: string) => { const p = stockPhotos.find(x => x.target === target); return p ? media.find(m => m.stock && m.stockKey === p.key)?.id ?? null : null }
  return {
    ...d, media, stockApplied: true, stockVersion: STOCK_VERSION,
    doctor: { ...d.doctor, portrait: d.doctor.portrait ?? idFor('portrait'), heroImage: d.doctor.heroImage ?? idFor('hero'), aboutImage: d.doctor.aboutImage ?? idFor('about') },
    branches: d.branches.map((b, i) => ({ ...b, image: b.image ?? idFor(`branch:${i}`) })),
    surgeries: d.surgeries.map(x => ({ ...x, image: x.image ?? idFor(`procedure:${x.slug}`) })),
    articles: d.articles.map(a => ({ ...a, image: a.image ?? idFor(`article:${a.slug}`) })),
  }
}

/** Brings content saved by an older version of the site up to date (fills new fields, refreshes sample illustrations). */
/** Wording the clinic retired (the «هادى / بهدوء» family): swapped in content saved before the change. */
const RETIRED_WORDING: [string, string][] = [
  // Health Care City dropped (Hagar, 5 Dec 2026): Settlement is Aspects Clinica only, 3 days a week
  ['أسبكتس كلينيكا: الأحد 7–10 م، الاثنين 9–12 ظهرًا، الخميس 5–8 م · هيلث كير سيتى (بالحجز المسبق): السبت والأربعاء 10–12 ظهرًا', 'أسبكتس كلينيكا: الأحد 7–10 م، الاثنين 9–12 ظهرًا، الخميس 5–8 م'],
  ['Aspects Clinica: Sun 7–10 pm, Mon 9 am–12 pm, Thu 5–8 pm · Health Care City (by appointment): Sat & Wed 10 am–12 pm', 'Aspects Clinica: Sun 7–10 pm, Mon 9 am–12 pm, Thu 5–8 pm'],
  ['أسبكتس كلينيكا وهيلث كير سيتى، التجمع الخامس', 'أسبكتس كلينيكا، التجمع الخامس'],
  ['Aspects Clinica and Health Care City, Fifth Settlement', 'Aspects Clinica, Fifth Settlement'],
  // Doctor's edits, 5 Dec 2026: new title, no area in the promise, booking needed but entry by order of arrival
  ['استشارى جراحة الأطفال وحديثى الولادة', 'أستاذ جراحة الأطفال وحديثى الولادة بجامعة القاهرة'],
  ['Consultant of Pediatric & Neonatal Surgery', 'Professor of Pediatric & Neonatal Surgery, Cairo University'],
  ['جرّاح أطفال فى التجمع بيشرح', 'جرّاح أطفال بيشرح'],
  ['A pediatric surgeon in New Cairo who', 'A pediatric surgeon who'],
  ['من زرار الحجز لأى فرع، أو واتساب مباشرة. بنرد خلال 15 دقيقة فى مواعيد العمل.', 'الحجز المسبق لازم، من زرار الحجز لأى فرع أو واتساب مباشرة. يوم الكشف الدخول بيكون بأسبقية الحضور، مش بميعاد بالساعة. بنرد خلال 15 دقيقة فى مواعيد العمل.'],
  ['Use the booking button for either branch, or WhatsApp us directly. We reply within 15 minutes during working hours.', 'Booking ahead is required, through the booking button for either branch or directly on WhatsApp. On the day, patients are seen in order of arrival, not at a set time. We reply within 15 minutes during working hours.'],
  ['وهنرتب ميعاد تانى يناسب حضرتك.', 'وهننقل الحجز ليوم تانى يناسب حضرتك.'],
  ['and we will arrange another time that suits you.', 'and we will move your booking to another day that suits you.'],
  ['تأكيد الميعاد وتذكير، ومعاه فيديو', 'تأكيد الحجز وتذكير، والدخول يوم الكشف بأسبقية الحضور. ومعاه فيديو'],
  ['Aspects Clinica و eterna Oveo Plaza، التجمع الخامس', 'أسبكتس كلينيكا، التجمع الخامس'],
  ['أسبكتس كلينيكا وإيتيرنا أوفيو بلازا، التجمع الخامس', 'أسبكتس كلينيكا، التجمع الخامس'],
  ['Aspects Clinica and eterna Oveo Plaza, Fifth Settlement', 'Aspects Clinica, Fifth Settlement'],
  ['السبت إلى الخميس · بالحجز المسبق', 'أسبكتس كلينيكا: الأحد 7–10 م، الاثنين 9–12 ظهرًا، الخميس 5–8 م'],
  ['Saturday to Thursday · by appointment', 'Aspects Clinica: Sun 7–10 pm, Mon 9 am–12 pm, Thu 5–8 pm'],
  ['الأحد 7–10 م · الاثنين 9–12 ظهرًا · الخميس 5–8 م', 'أسبكتس كلينيكا: الأحد 7–10 م، الاثنين 9–12 ظهرًا، الخميس 5–8 م'],
  ['Sun 7–10 pm · Mon 9 am–12 pm · Thu 5–8 pm', 'Aspects Clinica: Sun 7–10 pm, Mon 9 am–12 pm, Thu 5–8 pm'],
  ['أكتر من 15 سنة فى جراحة', 'أكتر من 17 سنة فى جراحة'],
  ['+15 سنة فى جراحة', '+17 سنة فى جراحة'],
  ['Over 15 years in', 'Over 17 years in'],
  ['15+ years in', '17+ years in'],
  ['نفس الدكتور، ونفس الهدوء، فى فرعين', 'نفس الدكتور، ونفس طريقة الشرح، فى فرعين'],
  ['من الطهارة لحد أدق العمليات، بهدوء ومن غير استعجال.', 'من الطهارة لحد أدق العمليات، بوضوح ومن غير استعجال.'],
  ['الطهارة، بهدوء وبطريقة واضحة', 'الطهارة، بخطوات واضحة ومفهومة'],
  ['شرح هادى، وتخرج بورقة', 'شرح واضح، وتخرج بورقة'],
  ['كل خطوة بتتشرح لحضرتك بهدوء، من', 'كل خطوة بتتشرح لحضرتك بالتفصيل، من'],
  ['لجام اللسان، بتقييم هادى', 'لجام اللسان، بتقييم دقيق'],
  ['الخيارات بهدوء', 'الخيارات بوضوح'],
  ['شرح هادى وواضح قبل', 'شرح واضح ومفصّل قبل'],
  ['رسم توضيحى هادى عن', 'رسم توضيحى عن'],
  ['إجابات هادية على أسئلة الأهالى', 'إجابات واضحة على أسئلة الأهالى'],
  // Audit of 7 Dec 2026: last «هادى / بهدوء» in the articles, varicocele no longer offered
  ['وبين النوبات بيبقى هادى أو نعسان', 'وبين النوبات بيبقى عادى أو نعسان'],
  ['احجز كشف جراحة أطفال بهدوء.', 'احجز كشف جراحة أطفال من غير قلق.'],
  ['وبعض حالات الفتق، والدوالى، والمرارة', 'وبعض حالات الفتق، والمرارة'],
  ['some hernias, varicocele, gallbladder', 'some hernias, gallbladder'],
  // Settlement hours confirmed by Hagar, 18 Dec 2026: Thursday is now 8–11 pm (last, so it also updates the lines above)
  ['الخميس 5–8 م', 'الخميس 8–11 م'],
  ['Thu 5–8 pm', 'Thu 8–11 pm'],
]
function retireWording<T>(v: T): T {
  // final «ى» first, so the retired phrases (written with «ى» too) match content saved with either spelling
  if (typeof v === 'string') return RETIRED_WORDING.reduce((s, [a, b]) => s.split(a).join(b), finalYa(v as string)) as T
  if (Array.isArray(v)) return v.map(retireWording) as T
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, retireWording(x)])) as T
  return v
}


const CONTENT_REV = 3
const oldSeedQuestions = new Map([...baseSurgeries, ...extraSurgeries].map(s => [s.slug, new Set(s.faqs.map(f => f.q.ar))]))
const scheduledSlugs = new Set(scheduledArticles.map(a => a.slug))
/**
 * Built-in copy updates, each applied once, keeping anything the clinic wrote itself:
 * 1 = full procedure answers + new articles, 2 = the scheduled articles (Dec 2026 to Dec 2027),
 * 3 = the doctor's edits of 5 Dec 2026 (title, bio, services order, girls' hernia page, neck cysts, booking by order of arrival).
 */
function withContentRev(d: ContentDB, s: ContentDB): ContentDB {
  const rev = d.contentRev ?? 0
  if (rev >= CONTENT_REV) return d
  return rev >= 2 ? withDoctorEdits(d, s) : withDoctorEdits(withEarlierRevs(d, s, rev), s)
}

function withEarlierRevs(d: ContentDB, s: ContentDB, rev: number): ContentDB {
  const have = new Set(d.articles.map(a => a.slug))
  const missing = s.articles.filter(a => !have.has(a.slug)).map(a => ({ ...a, image: null }))
  // scheduled articles go on top (newest first), the rest at the end as before
  const articles = [...missing.filter(a => scheduledSlugs.has(a.slug)), ...d.articles, ...missing.filter(a => !scheduledSlugs.has(a.slug))]
  if (rev >= 1) return { ...d, articles, contentRev: 2 }
  const surgeries = d.surgeries.map(x => {
    const full = s.surgeries.find(y => y.slug === x.slug)
    if (!full || !procedureFaqs[x.slug]) return x
    const old = oldSeedQuestions.get(x.slug) ?? new Set<string>()
    const own = x.faqs.filter(f => !old.has(f.q.ar))
    return { ...x, faqs: [...full.faqs, ...own] }
  })
  return { ...d, surgeries, articles, contentRev: 2 }
}

/** Services the doctor wants on top (5 Dec 2026), in this order; the rest keep the clinic's own order. */
const TOP_SERVICES = ['circumcision', 'inguinal-hernia', 'inguinal-hernia-girls', 'undescended-testis', 'hypospadias', 'appendicitis']

/** Dr. Khaled's edits of 5 Dec 2026. Text the clinic already rewrote itself is kept. */
function withDoctorEdits(d: ContentDB, s: ContentDB): ContentDB {
  const seedOf = (slug: string) => s.surgeries.find(x => x.slug === slug)
  let surgeries = d.surgeries.filter(x => x.slug !== 'varicocele').map(x => {
    const seedX = seedOf(x.slug)
    if (!seedX) return x
    if (x.slug === 'inguinal-hernia' && x.name.ar === 'الفتق الإربى') return { ...x, name: seedX.name, hero: seedX.hero }
    if (x.slug === 'neck-swellings') {
      const what = x.what.ar.includes('الخيشومى') ? x.what : seedX.what
      const signs = x.signs.some(g => g.ar.includes('الخيشومى')) ? x.signs : seedX.signs
      const extra = seedX.faqs.filter(f => f.q.ar.includes('الليمفاوى') && !x.faqs.some(g => g.q.ar === f.q.ar))
      return { ...x, what, signs, faqs: [...x.faqs, ...extra] }
    }
    return x
  })
  const girls = seedOf('inguinal-hernia-girls')
  if (girls && !surgeries.some(x => x.slug === girls.slug)) surgeries.push(girls)
  const rank = (slug: string) => { const i = TOP_SERVICES.indexOf(slug); return i < 0 ? TOP_SERVICES.length : i }
  surgeries = surgeries.map((x, i) => [x, i] as const).sort((a, b) => rank(a[0].slug) - rank(b[0].slug) || a[1] - b[1]).map(([x], i) => ({ ...x, index: String(i + 1).padStart(2, '0') }))

  const doc = d.doctor
  // seed text (any earlier version) is replaced; text the clinic wrote itself is kept
  const oldStory = (doc.story.ar.includes('بيستقبل الأهالى فى التجمع الخامس والجيزة. من أول كشف') && !doc.story.ar.includes('قصر العينى')) || doc.story.ar.includes('وليه أكتر من 30 بحث منشور فى مجلات علمية متخصصة، أغلبها عن الإحليل السفلى، والفتق الإربى بالمنظار، وتشوهات الشرج الخلقية، والشفة الأرنبية، وجراحات المناظير للأطفال.')
  const oldTimeline = doc.timeline.some(m => m.d.ar.includes('(يتأكد من الدكتور)'))
  const oldBio = doc.bio.ar.startsWith('أكتر من 17 سنة فى جراحة الأطفال') || doc.bio.ar.startsWith('أكتر من 15 سنة فى جراحة الأطفال') || doc.bio.ar.startsWith('أستاذ جراحة الأطفال وحديثى الولادة بجامعة القاهرة، بخبرة 17 سنة وأكتر من 30 بحث')
  const oldHighlights = !doc.highlights.some(h => h.ar.includes('بحث')) || (doc.highlights.some(h => h.ar === 'شرح مكتوب قبل أى قرار') && !doc.highlights.some(h => h.ar.includes('1500')))
  const doctor = {
    ...doc,
    story: oldStory ? s.doctor.story : doc.story,
    timeline: oldTimeline ? s.doctor.timeline : doc.timeline,
    bio: oldBio ? s.doctor.bio : doc.bio,
    highlights: oldHighlights ? s.doctor.highlights : doc.highlights,
  }

  const arrival = s.faqs.find(f => f.q.ar === 'هل الكشف بميعاد محدد بالساعة؟')
  let faqs = d.faqs
  if (arrival && !faqs.some(f => f.q.ar === arrival.q.ar)) {
    const cat = d.faqCategories.some(c => c.id === 'booking') ? 'booking' : arrival.category
    const at = faqs.findIndex(f => f.q.ar === 'إزاى أحجز كشف؟')
    const item = { ...arrival, category: cat }
    faqs = at < 0 ? [item, ...faqs] : [...faqs.slice(0, at + 1), item, ...faqs.slice(at + 1)]
  }
  return { ...d, doctor, surgeries, faqs, contentRev: CONTENT_REV }
}

function upgrade(d: ContentDB | null): ContentDB | null {
  d = d ? retireWording(d) : d
      if (d?.version === 1) {
        // Fill fields added after this browser first saved content
        const s = seed()
        const merged: ContentDB = {
          ...s, ...d,
          doctor: { ...s.doctor, ...d.doctor },
          faqCategories: d.faqCategories ?? s.faqCategories,
          faqs: d.faqCategories ? d.faqs : s.faqs,
          contact: d.contact ? { ...d.contact, whatsapp: /^2010{9}$/.test(d.contact.whatsapp ?? '') ? s.contact.whatsapp : d.contact.whatsapp } : s.contact,
          // Browsers that never synced the channel get the built-in list of the most watched videos
          videos: d.videos?.length ? d.videos : s.videos,
          guide: d.guide ?? s.guide,
          aftercare: d.aftercare ?? s.aftercare,
          tracking: { ...s.tracking, ...d.tracking },
          google: { ...s.google, ...d.google },
          surgical: { ...s.surgical, ...d.surgical },
          // The old hard-coded "220 reviews" stat now comes live from Google
          stats: (d.stats ?? s.stats).map(x => x.source || !/google/i.test(x.label.en) ? x : { ...x, source: 'google' as const, value: 0, label: { ar: 'تقييم على Google', en: 'Google reviews' } }),
          articles: d.articles ?? s.articles,
          youtube: { ...s.youtube, ...d.youtube, channel: !d.youtube?.channel || d.youtube.channel === '@dr.khaledsalah3930' ? s.youtube.channel : d.youtube.channel },
          socials: withRealSocials(d.socials ?? s.socials, s.socials),
          branches: (d.branches ?? s.branches).map(b => b.lat != null ? b : { ...b, ...(({ lat, lng }) => ({ lat, lng }))(s.branches.find(x => x.id === b.id) ?? { lat: 0, lng: 0 }) })
            .map(b => withRealBranch(b, s.branches.find(x => x.id === b.id))),
        }
        // Offer the sample photos once to browsers that saved content before they existed
        // Offer (or refresh) the sample illustrations unless this browser removed them on purpose
        const base = withContentRev({ ...merged, contentRev: d.contentRev, media: d.media ?? [] }, s)
        if (d.stockVersion === STOCK_VERSION) return base
        return d.stockApplied && !d.stockVersion && !d.media?.some(m => m.stock) ? { ...base, stockVersion: STOCK_VERSION } : withStock(base)
      }
      return null
}

function load(): ContentDB {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return upgrade(JSON.parse(raw) as ContentDB) ?? seed()
  } catch { /* fall through */ }
  return seed()
}

let db: ContentDB = load()
const subs = new Set<() => void>()
const emit = () => subs.forEach(f => f())
export class StorageFullError extends Error {}

// ---- Server mode (Laravel backend) ----
export type SaveState = 'idle' | 'saving' | 'saved' | 'error'
let saveState: SaveState = 'idle'
let saveError = ''
const saveSubs = new Set<() => void>()
const setSave = (s: SaveState, err = '') => { saveState = s; saveError = err; saveSubs.forEach(f => f()) }
/** Dashboard indicator: whether the last change reached the server. */
export function useSaveState() {
  const state = useSyncExternalStore(f => { saveSubs.add(f); return () => { saveSubs.delete(f) } }, () => saveState)
  return { state, error: saveError }
}
let saveTimer: ReturnType<typeof setTimeout> | undefined
let saving: Promise<void> | null = null
/** What the server holds, as far as this browser knows. Each save sends only the difference between it and `db`. */
let base: ContentDB | null = null

/** Content list → REST type (backend/routes/api.php). Images first, so they exist before a page points at them. */
const LISTS: [type: string, get: (d: ContentDB) => { id: string }[]][] = [
  ['media', d => d.media], ['faq-categories', d => d.faqCategories], ['procedures', d => d.surgeries], ['faqs', d => d.faqs],
  ['branches', d => d.branches], ['stats', d => d.stats], ['socials', d => d.socials], ['videos', d => d.videos],
  ['surgical-videos', d => d.surgical.videos], ['guide', d => d.guide], ['aftercare', d => d.aftercare], ['articles', d => d.articles],
]
const SETTINGS: [key: string, get: (d: ContentDB) => object][] = [
  ['doctor', d => d.doctor], ['contact', d => d.contact], ['tracking', d => d.tracking], ['youtube', d => d.youtube],
  ['surgical', d => { const { videos: _videos, ...rest } = d.surgical; return rest }], ['google', d => d.google],
  ['meta', d => ({ stockApplied: d.stockApplied ?? null, stockVersion: d.stockVersion ?? null, contentRev: d.contentRev ?? null })],
]
/** JSON with sorted keys, to compare two values whatever their key order. */
const stable = (v: unknown): string => JSON.stringify(v, (_k, x) => (x && typeof x === 'object' && !Array.isArray(x) ? Object.fromEntries(Object.keys(x).sort().map(k => [k, x[k]])) : x))
type Op = { method: 'PUT' | 'DELETE'; path: string; json?: unknown; media?: boolean }

/** The REST calls that turn `from` into `to`: images, deletes, other creates/updates, then any new order. */
function diffOps(from: ContentDB, to: ContentDB): Op[] {
  const media: Op[] = [], dels: Op[] = [], puts: Op[] = [], orders: Op[] = []
  for (const [type, get] of LISTS) {
    const a = get(from), b = get(to)
    const before = new Map(a.map(x => [x.id, x]))
    const after = new Set(b.map(x => x.id))
    for (const x of a) if (!after.has(x.id)) dels.push({ method: 'DELETE', path: `/admin/${type}/${encodeURIComponent(x.id)}` })
    for (const x of b) {
      const old = before.get(x.id)
      if (!old || stable(old) !== stable(x)) (type === 'media' ? media : puts).push({ method: 'PUT', path: `/admin/${type}/${encodeURIComponent(x.id)}`, json: x, media: type === 'media' })
    }
    const ids = b.map(x => x.id)
    if (stable(a.map(x => x.id).filter(id => after.has(id))) !== stable(ids.filter(id => before.has(id))) || ids.some(id => !before.has(id)))
      orders.push({ method: 'PUT', path: `/admin/${type}/order`, json: { ids } })
  }
  for (const [key, get] of SETTINGS) if (stable(get(from)) !== stable(get(to))) puts.push({ method: 'PUT', path: `/admin/settings/${key}`, json: get(to) })
  return [...media, ...dels, ...puts, ...orders]
}

/** Replaces the content with what the server returned (first load, or after a YouTube / Google refresh). */
function fromServer(c: ContentDB | null) {
  const next = upgrade(c)
  if (!next || !c) return
  base = c
  db = next
  // Visitors get the last published content instantly on their next visit, before the request returns
  try { if (!getToken()) localStorage.setItem(KEY, JSON.stringify(db)) } catch { /* full or private mode */ }
  emit()
  // Content saved by an older version of the site: publish the built-in upgrades (new fields, retired wording…)
  if (getToken() && stable(c) !== stable(next)) schedulePush()
}

function schedulePush() {
  clearTimeout(saveTimer)
  setSave('saving')
  saveTimer = setTimeout(() => { saveTimer = undefined; pushToServer() }, 700)
}

/** After an upload the server returns the image's file address: use it instead of the data: URL kept in the browser. */
function withUploaded(d: ContentDB, uploaded: Map<string, string>): ContentDB {
  if (!uploaded.size) return d
  return { ...d, media: d.media.map(m => (m.src.startsWith('data:') && uploaded.get(m.id) && !uploaded.get(m.id)!.startsWith('data:') ? { ...m, src: uploaded.get(m.id)! } : m)) }
}

async function pushToServer() {
  if (saving) await saving
  const sent = db
  setSave('saving')
  saving = (async () => {
    try {
      const uploaded = new Map<string, string>()
      const ops = base ? diffOps(base, sent) : []
      if (!base || ops.length > 60) {
        // Empty database (first publish) or a bulk change such as "reset": send the whole content at once
        const r = await api<{ content: ContentDB }>('/admin/content', { method: 'PUT', json: { content: sent } })
        r.content.media.forEach(m => uploaded.set(m.id, m.src))
      } else {
        for (const op of ops) {
          const r = await api<{ data?: MediaItem } | null>(op.path, { method: op.method, json: op.json })
          if (op.media && r?.data) uploaded.set(r.data.id, r.data.src)
        }
      }
      base = withUploaded(sent, uploaded)
      if (uploaded.size) { db = withUploaded(db, uploaded); emit() }
      setSave(saveTimer ? 'saving' : 'saved')
    } catch (e) {
      setSave('error', (e as Error).message)
    } finally { saving = null }
  })()
}

// The dashboard waits for the server copy before showing editors, so a form never starts from built-in text
let adminReady = false
const readySubs = new Set<() => void>()
const setReady = (v: boolean) => { adminReady = v; readySubs.forEach(f => f()) }
export const useAdminContentReady = () => useSyncExternalStore(f => { readySubs.add(f); return () => { readySubs.delete(f) } }, () => !BACKEND || adminReady)

/** Loads the published content. In the dashboard (signed in) this includes the API keys. */
export async function loadFromServer() {
  if (!BACKEND) return
  const signedIn = !!getToken()
  if (!signedIn) setReady(false)
  const r = await api<{ content: ContentDB | null; serverKeys?: typeof serverKeys }>(signedIn ? '/admin/content' : '/content')
  if (r.serverKeys) { serverKeys = r.serverKeys; keySubs.forEach(f => f()) }
  if (r.content) fromServer(r.content)
  else if (signedIn) { base = null; await pushToServer() } // empty database: publish the built-in content so it becomes editable
  if (signedIn) setReady(true)
}
/** Sends any change still waiting in the save timer, so the server works with what's on screen. */
export async function flushContent() {
  if (!BACKEND) return
  if (saveTimer) { clearTimeout(saveTimer); saveTimer = undefined; await pushToServer() }
  if (saving) await saving
}
/** Keys set in the server's .env (they never reach the browser; only whether they exist). */
let serverKeys = { youtube: false, places: false }
const keySubs = new Set<() => void>()
export const useServerKeys = () => useSyncExternalStore(f => { keySubs.add(f); return () => { keySubs.delete(f) } }, () => serverKeys)
/** For the sync buttons: the server returns the whole updated content. */
export const applyServerContent = (c: ContentDB) => fromServer(c)

if (BACKEND) loadFromServer().catch(() => { /* the built-in or cached content stays on screen */ })

function commit(next: ContentDB) {
  if (BACKEND) {
    db = next
    emit()
    if (getToken()) schedulePush()
    return
  }
  try { localStorage.setItem(KEY, JSON.stringify(next)) } catch (e) {
    if (e instanceof DOMException && /quota/i.test(e.name + e.message)) throw new StorageFullError('Browser storage is full')
  }
  db = next
  emit()
}
const subscribe = (f: () => void) => { subs.add(f); return () => subs.delete(f) }

export function useContent<T>(select: (d: ContentDB) => T): T {
  return useSyncExternalStore(subscribe, () => select(db))
}
export const getContent = () => db

/** Re-number surgery indexes (01, 02…) in list order. */
const renumber = (list: CmsSurgery[]) => list.map((s, i) => ({ ...s, index: String(i + 1).padStart(2, '0') }))
const move = <T,>(list: T[], i: number, dir: -1 | 1) => {
  const j = i + dir; if (j < 0 || j >= list.length) return list
  const next = [...list]; [next[i], next[j]] = [next[j], next[i]]; return next
}
type ListKey = 'surgeries' | 'faqs' | 'branches' | 'stats' | 'media' | 'faqCategories' | 'socials' | 'videos' | 'guide' | 'aftercare' | 'articles'

export const cms = {
  setDoctor(patch: Partial<CmsDoctor>) { commit({ ...db, doctor: { ...db.doctor, ...patch } }) },
  setContact(patch: Partial<CmsContact>) { commit({ ...db, contact: { ...db.contact, ...patch } }) },

  upsert<K extends ListKey>(key: K, item: ContentDB[K][number]) {
    const list = db[key] as { id?: string; slug?: string }[]
    const idOf = (x: { id?: string; slug?: string }) => x.id ?? x.slug
    const exists = list.some(x => idOf(x) === idOf(item as never))
    let next = exists ? list.map(x => (idOf(x) === idOf(item as never) ? item : x)) : [...list, item]
    if (key === 'surgeries') next = renumber(next as CmsSurgery[])
    commit({ ...db, [key]: next })
  },
  remove(key: ListKey, id: string) {
    let next = (db[key] as { id?: string; slug?: string }[]).filter(x => (x.id ?? x.slug) !== id)
    if (key === 'surgeries') next = renumber(next as CmsSurgery[])
    const patch: Partial<ContentDB> = { [key]: next }
    if (key === 'faqCategories') patch.faqs = db.faqs.map(f => (f.category === id ? { ...f, category: undefined } : f))
    if (key === 'media') {
      // Clear references to a deleted image
      patch.surgeries = db.surgeries.map(s => (s.image === id ? { ...s, image: null } : s))
      patch.branches = db.branches.map(b => (b.image === id ? { ...b, image: null } : b))
      patch.doctor = { ...db.doctor, portrait: db.doctor.portrait === id ? null : db.doctor.portrait, heroImage: db.doctor.heroImage === id ? null : db.doctor.heroImage, aboutImage: db.doctor.aboutImage === id ? null : db.doctor.aboutImage }
    }
    commit({ ...db, ...patch })
  },
  toggle(key: ListKey, id: string) {
    commit({ ...db, [key]: (db[key] as { id?: string; slug?: string; enabled: boolean }[]).map(x => ((x.id ?? x.slug) === id ? { ...x, enabled: !x.enabled } : x)) })
  },
  move(key: ListKey, id: string, dir: -1 | 1) {
    const list = db[key] as { id?: string; slug?: string }[]
    let next = move(list, list.findIndex(x => (x.id ?? x.slug) === id), dir)
    if (key === 'surgeries') next = renumber(next as CmsSurgery[])
    commit({ ...db, [key]: next })
  },
  setYouTube(p: Partial<YouTubeSync>) {
    commit({ ...db, youtube: { ...db.youtube, ...p } })
  },
  /** Adds channel videos that aren't in the list yet and refreshes view counts. Titles and order you edited are kept. */
  importVideos(items: { id: string; title: string; views: string; viewCount?: number; published?: string }[]) {
    const byId = new Map(db.videos.map(v => [youtubeId(v.url), v]))
    const updated = db.videos.map(v => { const f = items.find(i => i.id === youtubeId(v.url)); return f ? { ...v, views: f.views || v.views, viewCount: f.viewCount ?? v.viewCount, published: v.published ?? f.published } : v })
    const added: Video[] = items.filter(i => !byId.has(i.id)).map(i => ({
      id: uid(), url: `https://www.youtube.com/watch?v=${i.id}`, views: i.views, viewCount: i.viewCount, published: i.published, featured: false, enabled: db.youtube.autoShow,
      // Same YouTube title in both languages until someone translates it in the dashboard
      title: { ar: i.title, en: i.title },
    }))
    const videos = [...added, ...updated]
    commit({ ...db, videos, youtube: { ...db.youtube, lastSync: new Date().toISOString(), lastError: null } })
    return added.length
  },
  setSurgical(p: Partial<SurgicalChannel>) { commit({ ...db, surgical: { ...db.surgical, ...p } }) },
  toggleSurgicalVideo(id: string) {
    commit({ ...db, surgical: { ...db.surgical, videos: db.surgical.videos.map(v => (v.id === id ? { ...v, enabled: !v.enabled } : v)) } })
  },
  /** Second channel: adds new uploads (shown, since the whole page is off until the doctor decides) and refreshes view counts. */
  importSurgicalVideos(items: { id: string; title: string; views: string; viewCount?: number; published?: string }[]) {
    const have = new Set(db.surgical.videos.map(v => youtubeId(v.url)))
    const updated = db.surgical.videos.map(v => { const f = items.find(i => i.id === youtubeId(v.url)); return f ? { ...v, views: f.views || v.views, viewCount: f.viewCount ?? v.viewCount } : v })
    const added: Video[] = items.filter(i => !have.has(i.id)).map(i => ({
      id: uid(), url: `https://www.youtube.com/watch?v=${i.id}`, views: i.views, viewCount: i.viewCount, published: i.published, featured: false, enabled: true,
      title: { ar: i.title, en: i.title },
    }))
    commit({ ...db, surgical: { ...db.surgical, videos: [...added, ...updated], lastSync: new Date().toISOString(), lastError: null } })
    return added.length
  },
  setGoogle(p: Partial<GoogleSync>) { commit({ ...db, google: { ...db.google, ...p } }) },
  setTracking(p: Partial<Tracking>) { commit({ ...db, tracking: { ...db.tracking, ...p } }) },
  setFeaturedVideo(id: string) {
    commit({ ...db, videos: db.videos.map(v => ({ ...v, featured: v.id === id })) })
  },
  setPrimaryBranch(id: string) {
    const list = db.branches.map(b => ({ ...b, primary: b.id === id }))
    commit({ ...db, branches: [...list.filter(b => b.primary), ...list.filter(b => !b.primary)] })
  },
  addMedia(m: Omit<MediaItem, 'id' | 'createdAt' | 'enabled'>) {
    const item: MediaItem = { ...m, id: uid(), enabled: true, createdAt: new Date().toISOString() }
    commit({ ...db, media: [item, ...db.media] }); return item
  },
  reset() { commit(seed()) },
  addStock() { commit(withStock(db)) },
  /** Deletes every sample stock photo and clears the slots that used them. */
  removeStock() { commit({ ...pruneStock(db, true), stockApplied: true, stockVersion: STOCK_VERSION }) },
}

/** Resolve an image id to a src, or null when missing or disabled. */
export function imageSrc(d: ContentDB, id: string | null | undefined) {
  if (!id) return null
  const m = d.media.find(x => x.id === id)
  return m && m.enabled ? m.src : null
}

/** Read an uploaded file, scale it to at most `max` px and re-encode as WebP to keep storage small. */
export function compressImage(file: File, max = 1600, quality = 0.82): Promise<string> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      const k = Math.min(1, max / Math.max(img.width, img.height))
      const c = document.createElement('canvas')
      c.width = Math.round(img.width * k); c.height = Math.round(img.height * k)
      c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height)
      URL.revokeObjectURL(url)
      resolve(c.toDataURL('image/webp', quality))
    }
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('Not an image')) }
    img.src = url
  })
}

/** Public-site view: only enabled items, with images resolved. */
export function useSite() {
  const d = useContent(x => x)
  const today = cairoToday()
  return {
    db: d,
    doctor: d.doctor,
    // Number procedures by their visible order on the site
    surgeries: d.surgeries.filter(s => s.enabled).map((s, i) => ({ ...s, index: String(i + 1).padStart(2, '0') })),
    faqs: d.faqs.filter(f => f.enabled),
    // Keep at least one branch so booking buttons always have a target
    branches: d.branches.some(b => b.enabled) ? d.branches.filter(b => b.enabled) : d.branches.slice(0, 1),
    // The Google stat shows the live count and average, and stays hidden until the first sync
    stats: d.stats.filter(s => s.enabled && (s.source !== 'google' || d.google.count)).map(s => s.source === 'google'
      ? { ...s, value: d.google.count ?? 0, label: { ar: `تقييم على Google بمتوسط ${d.google.rating?.toFixed(1)}`, en: `Google reviews, averaging ${d.google.rating?.toFixed(1)}` } } : s),
    google: d.google,
    googleReviews: d.google.reviews.filter(r => !r.hidden && r.text),
    faqCategories: d.faqCategories.filter(c => c.enabled),
    contact: d.contact,
    socials: d.socials.filter(x => x.enabled && x.url),
    videos: d.videos.filter(v => v.enabled && youtubeId(v.url)),
    surgical: { show: d.surgical.show, videos: d.surgical.videos.filter(v => v.enabled && youtubeId(v.url)) },
    // The featured video, or the first live one when none is marked
    featuredVideo: d.videos.find(v => v.featured && v.enabled && youtubeId(v.url)) ?? d.videos.find(v => v.enabled && youtubeId(v.url)) ?? null,
    guide: d.guide.filter(g => g.enabled),
    aftercare: d.aftercare.filter(g => g.enabled),
    // scheduled articles (date still ahead, Cairo time) stay hidden until their day
    articles: d.articles.filter(a => a.enabled && a.slug && !isScheduled(a.date, today)),
    img: (id: string | null | undefined) => imageSrc(d, id),
  }
}

/** Extract the 11-character YouTube id from a link (watch, youtu.be, shorts, embed, live) or a bare id. */
/** Numeric views for sorting: the synced count, else parsed from text like "171K" or "1.2M". */
export function viewsOf(v: Pick<Video, 'views' | 'viewCount'>): number {
  if (v.viewCount != null) return v.viewCount
  const m = (v.views ?? '').replace(/,/g, '').match(/([\d.]+)\s*([KkMm]?)/)
  if (!m) return 0
  return parseFloat(m[1]) * (/k/i.test(m[2]) ? 1e3 : /m/i.test(m[2]) ? 1e6 : 1)
}

export const CHANNEL_URL = 'https://www.youtube.com/channel/UCmHqUf0vI7lohE_7NbLd3DA'

export function youtubeId(input: string | undefined | null): string | null {
  if (!input) return null
  const v = input.trim()
  if (/^[\w-]{11}$/.test(v)) return v
  const m = v.match(/(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/|v\/)|youtu\.be\/)([\w-]{11})/)
  return m ? m[1] : null
}
