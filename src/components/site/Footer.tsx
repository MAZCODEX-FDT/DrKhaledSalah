import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { MessageCircle } from 'lucide-react'
import ShinyText from '../reactbits/ShinyText'
import Logo from './Logo'
import SocialIcon from './SocialIcon'
import PlayTiles from './PlayTiles'
import { useI18n } from '../../lib/i18n'
import { ui, waLink } from '../../content/site'
import { useSite } from '../../lib/content'
import { gsap, useGSAP } from '../../lib/smooth'

export default function Footer() {
  const { t, lang } = useI18n()
  const { branches, doctor, surgeries, socials, surgical } = useSite()
  const root = useRef<HTMLElement>(null)
  useGSAP(() => {
    gsap.from('[data-f="big"]', {
      yPercent: 60, opacity: 0, ease: 'expo.out', duration: 1.6,
      scrollTrigger: { trigger: '[data-f="big"]', start: 'top 95%', once: true },
    })
  }, { scope: root, dependencies: [lang], revertOnUpdate: true })

  return (
    <footer ref={root} className="brand-pattern relative overflow-hidden bg-navy pt-28">
      <PlayTiles cols={20} rows={1} offset={2} className="absolute inset-x-0 top-0 hidden md:grid" />
      <PlayTiles cols={8} rows={1} offset={2} className="absolute inset-x-0 top-0 md:hidden" />
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-start justify-between gap-10 border-b hairline pb-16 lg:flex-row lg:items-end">
          <h2 className="max-w-2xl font-display text-[clamp(2rem,4.5vw,4rem)] font-light leading-tight">
            {lang === 'ar' ? 'عندك سؤال؟ اسأل قبل ما تقرر.' : 'Have a question? Ask before you decide.'}
          </h2>
          <a href={waLink(branches[0].whatsapp, t(ui.waMsg))} target="_blank" rel="noreferrer" className="btn-gold">
            <MessageCircle className="size-4" /> {lang === 'ar' ? 'كلّمنا على واتساب' : 'Message us on WhatsApp'}
          </a>
        </div>

        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-5">
            {/* The logo already carries the name and title, so the title line under it is gone */}
            <Logo className="h-20" />
            <div className="flex gap-2">
              {socials.map(s => (
                <a key={s.id} href={s.url} target="_blank" rel="noreferrer" className="flex size-10 items-center justify-center rounded-full border hairline text-cloud/70 transition hover:border-gold hover:text-gold" aria-label={s.label}><SocialIcon platform={s.platform} /></a>
              ))}
            </div>
          </div>
          <div>
            <h2 className="mb-3 text-sm text-mist">{t(ui.nav.surgeries)}</h2>
            <ul className="text-sm text-cloud/65">
              {surgeries.slice(0, 8).map(s => <li key={s.slug}><Link className="inline-flex min-h-11 items-center hover:text-cloud" to={`/procedures/${s.slug}`}>{t(s.name)}</Link></li>)}
            </ul>
          </div>
          <div>
            <h2 className="mb-3 text-sm text-mist">{t(ui.nav.branches)}</h2>
            <ul className="space-y-3 text-sm text-cloud/65">
              {branches.map(b => <li key={b.id}>{t(b.name)}<span className="block text-cloud/40 rtl:text-right" dir="ltr">{b.phone}</span></li>)}
            </ul>
          </div>
          <div>
            <h2 className="mb-3 text-sm text-mist">{lang === 'ar' ? 'روابط' : 'Links'}</h2>
            <ul className="text-sm text-cloud/65">
              <li><Link className="inline-flex min-h-11 items-center hover:text-cloud" to="/about">{t(ui.nav.about)}</Link></li>
              <li><Link className="inline-flex min-h-11 items-center hover:text-cloud" to="/videos">{t(ui.nav.videos)}</Link></li>
              {surgical.show && surgical.videos.length > 0 && <li><Link className="inline-flex min-h-11 items-center hover:text-cloud" to="/surgical-videos">{lang === 'ar' ? 'العمليات بالتفصيل' : 'Operations in detail'}</Link></li>}
              <li><Link className="inline-flex min-h-11 items-center hover:text-cloud" to="/faq">{t(ui.nav.faq)}</Link></li>
              <li><Link className="inline-flex min-h-11 items-center hover:text-cloud" to="/before-your-visit">{t(ui.nav.guide)}</Link></li>
              <li><Link className="inline-flex min-h-11 items-center hover:text-cloud" to="/after-circumcision">{t(ui.nav.aftercare)}</Link></li>
              <li><Link className="inline-flex min-h-11 items-center hover:text-cloud" to="/articles">{t(ui.nav.articles)}</Link></li>
              <li><Link className="inline-flex min-h-11 items-center hover:text-cloud" to="/contact">{t(ui.nav.contact)}</Link></li>
              <li><Link className="inline-flex min-h-11 items-center hover:text-cloud" to="/book">{t(ui.nav.book)}</Link></li>
              <li><Link className="inline-flex min-h-11 items-center hover:text-cloud" to="/privacy">{lang === 'ar' ? 'الخصوصية' : 'Privacy'}</Link></li>
              <li><Link className="inline-flex min-h-11 items-center hover:text-cloud" to="/dashboard">{t(ui.nav.dashboard)}</Link></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="pointer-events-none select-none overflow-hidden px-4">
        <div data-f="big" className="whitespace-nowrap text-center font-display text-[clamp(4rem,15vw,16rem)] font-light leading-[.9]">
          <ShinyText text={lang === 'ar' ? 'د. خالد صلاح' : 'Khaled Salah'} color="#1d4f9a" shineColor="#e3f2fb" speed={5} />
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-4 border-t hairline px-6 py-6 text-xs text-cloud/40">
        <span>© {new Date().getFullYear()} {t(doctor.name)}</span>
        <span>{lang === 'ar' ? 'المحتوى للتوعية ولا يغنى عن الكشف الطبى' : 'Content is for awareness and does not replace a medical consultation'}</span>
        <span>{lang === 'ar' ? 'تصميم وتطوير' : 'Designed & developed by'} <a href="https://mazcodex.com" target="_blank" rel="noopener" dir="ltr" className="font-latin font-semibold tracking-wide text-cloud/70 underline-offset-4 transition-colors hover:text-cloud hover:underline">MAZCODEX</a></span>
      </div>
    </footer>
  )
}
