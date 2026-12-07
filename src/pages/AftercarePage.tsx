import { Link } from 'react-router-dom'
import { AlertTriangle, Check, ClipboardList, Download, Phone, Printer, Stethoscope } from 'lucide-react'
import PageHero from './PageHero'
import Reveal from '../components/site/Reveal'
import { FullLogo } from '../components/site/Logo'
import { useI18n } from '../lib/i18n'
import { ui } from '../content/site'
import { useSite } from '../lib/content'
import { track } from '../lib/track'

const lines = (s: string) => s.split('\n').map(x => x.trim()).filter(Boolean)

/**
 * "After circumcision" home-care instructions, with a one-page sheet parents can print or save as PDF.
 * Same layout as the "Before your visit" guide; the sections are edited in Dashboard → Website → After circumcision.
 * The last section is the warning list ("call us straight away") and is highlighted.
 */
export default function AftercarePage() {
  const { t, lang } = useI18n()
  const { aftercare, branches, doctor } = useSite()
  const ar = lang === 'ar'
  const print = () => { track('aftercare_download'); window.print() }
  const last = aftercare.length - 1

  return (
    <>
      <PageHero eyebrow={t(ui.nav.aftercare)} title={ar ? 'تعليمات بعد الطهارة' : 'Care after circumcision'}>
        {ar ? 'كل اللى محتاج تعرفوه فى البيت خلال أول أسبوعين، خطوة بخطوة. تقدروا تحفظوها PDF أو تطبعوها وتحطوها جنب الحفاضات.' : 'Everything you need at home in the first two weeks, step by step. Save it as a PDF, or print it and keep it next to the nappies.'}
      </PageHero>

      <section className="bg-cloud py-24 text-ink sm:py-32">
        <Reveal className="mx-auto max-w-7xl px-6">
          <div data-reveal className="mb-12 flex flex-wrap items-center justify-between gap-4 rounded-[2rem] bg-mist p-6 sm:p-8">
            <p className="max-w-xl text-lg">{ar ? 'الورقة دى فيها كل التعليمات فى صفحة واحدة، ومكان لميعاد المتابعة وملاحظات الدكتور، وأرقام الفرعين.' : 'This sheet has every instruction on one page, space for the follow-up date and the doctor\'s notes, and both branch numbers.'}</p>
            <div className="flex flex-wrap gap-3">
              <button onClick={print} className="btn-blue"><Download className="size-4" />{ar ? 'حمّل الورقة PDF' : 'Download the sheet (PDF)'}</button>
              <button onClick={print} className="btn-ghost !border-ink/15 hover:!bg-night/5"><Printer className="size-4" />{ar ? 'اطبع' : 'Print'}</button>
            </div>
          </div>

          <ol className="grid gap-5 md:grid-cols-2">
            {aftercare.map((g, i) => (
              <li key={g.id} data-reveal data-delay={(i % 2) * .08}
                className={`rounded-[2rem] p-8 sm:p-10 ${i === last ? 'calm-night brand-pattern text-cloud md:col-span-2' : 'border hairline-dark bg-white'}`}>
                {i === last
                  ? <AlertTriangle className="size-6 text-gold" />
                  : <span className="font-serif text-sm font-bold text-blue">{String(i + 1).padStart(2, '0')}</span>}
                <h2 className="mt-3 font-display text-2xl sm:text-3xl">{t(g.title)}</h2>
                <ul className={`mt-6 space-y-3 ${i === last ? 'sm:columns-2 sm:gap-10' : ''}`}>
                  {lines(t(g.items)).map((x, j) => (
                    <li key={j} className={`flex gap-3 break-inside-avoid ${i === last ? 'text-cloud/85' : 'text-ink/75'}`}>
                      <Check className={`mt-1 size-4 shrink-0 ${i === last ? 'text-gold' : 'text-blue'}`} />{x}
                    </li>
                  ))}
                </ul>
                {i === last && (
                  <div className="mt-8 flex flex-wrap gap-3">
                    {branches.map(b => (
                      <a key={b.id} href={`tel:${b.phone.replace(/\s/g, '')}`} onClick={() => track('contact_call', { branch: b.id, page: 'aftercare' })}
                        className={b.primary ? 'btn-gold' : 'btn-ghost'}><Phone className="size-4" />{t(b.name)}</a>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ol>

          <div data-reveal className="mt-14 flex flex-wrap items-center gap-4">
            <Link to="/procedures/circumcision" className="btn-blue"><Stethoscope className="size-4" />{ar ? 'صفحة الطهارة' : 'Circumcision page'}</Link>
            <Link to="/before-your-visit" className="btn-ghost !border-ink/15 hover:!bg-night/5"><ClipboardList className="size-4" />{t(ui.nav.guide)}</Link>
            <Link to="/faq" className="btn-ghost !border-ink/15 hover:!bg-night/5">{t(ui.nav.faq)}</Link>
          </div>
          <p className="mt-6 text-sm text-ink/50">{ar ? 'الإرشادات دى عامة. الروشتة والتعليمات اللى الدكتور بيكتبهالكم هى اللى تمشوا عليها.' : 'This guidance is general. Follow the prescription and the instructions the doctor writes for you.'}</p>
        </Reveal>
      </section>

      {/* One-page sheet: hidden on screen, the only thing printed (see .print-sheet in index.css) */}
      <div className="print-sheet" dir={ar ? 'rtl' : 'ltr'} aria-hidden="true">
        <header className="ps-head">
          <FullLogo className="h-12" tone="navy" />
          <div>
            <strong>{t(doctor.name)}</strong>
            <span>{t(doctor.title)}</span>
          </div>
        </header>
        <h1>{ar ? 'تعليمات بعد الطهارة' : 'Care after circumcision'}</h1>
        <div className="ps-grid">
          {aftercare.map((g, i) => (
            <section key={g.id} className={i === last ? 'ps-alert' : ''}>
              <h2>{i === last ? '' : `${String(i + 1).padStart(2, '0')} · `}{t(g.title)}</h2>
              <ul>{lines(t(g.items)).map((x, j) => <li key={j}>{x}</li>)}</ul>
            </section>
          ))}
          <section className="ps-fill">
            <h2>{ar ? 'زيارة المتابعة' : 'Follow-up visit'}</h2>
            <p>{ar ? 'اليوم والفرع:' : 'Day and branch:'}</p>
            <small>{ar ? 'الحجز مسبق، والدخول بأسبقية الحضور.' : 'Booking needed; seen in order of arrival.'}</small>
          </section>
          <section className="ps-fill">
            <h2>{ar ? 'ملاحظات الدكتور' : 'Doctor\'s notes'}</h2>
          </section>
        </div>
        <footer className="ps-foot">
          {branches.map(b => (
            <div key={b.id}><strong>{t(b.name)}</strong><span dir="ltr">{b.phone}</span><span>{ar ? 'واتساب' : 'WhatsApp'}: <span dir="ltr">{b.whatsapp}</span></span></div>
          ))}
        </footer>
        <p className="ps-note">{ar ? 'إرشادات عامة. الروشتة والتعليمات المكتوبة من الدكتور هى اللى تمشوا عليها.' : 'General guidance. Follow the prescription and the doctor\'s written instructions.'}</p>
      </div>
    </>
  )
}
