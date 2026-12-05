import { Link } from 'react-router-dom'
import Reveal from './Reveal'
import { useI18n } from '../../lib/i18n'
import { useSite } from '../../lib/content'

/** "Experience built step by step": the doctor's career timeline (About page and home page). */
export default function CareerTimeline({ more = false }: { more?: boolean }) {
  const { t, lang } = useI18n()
  const { doctor } = useSite()
  const timeline = doctor.timeline ?? []
  if (!timeline.length) return null
  return (
    <section className="bg-cloud py-24 text-ink sm:py-32">
      <Reveal className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <span data-reveal className="pill bg-mist text-blue">{lang === 'ar' ? 'المسيرة' : 'Career'}</span>
          <h2 data-reveal className="mt-5 font-display text-[clamp(2rem,4vw,3.2rem)] leading-tight text-navy">{lang === 'ar' ? 'خبرة اتبنت خطوة بخطوة' : 'Experience built step by step'}</h2>
          {more && <Link data-reveal to="/about" className="btn-ghost mt-8 !border-navy/20 hover:!bg-navy/5">{lang === 'ar' ? 'اعرف أكتر عن الدكتور' : 'More about the doctor'}</Link>}
        </div>
        <ol className="relative space-y-10 border-s-2 border-mist ps-8">
          {timeline.map((m, i) => (
            <li key={i} data-reveal data-delay={i * .06} className="relative">
              <span className={`absolute -start-[2.6rem] top-1 size-4 rounded-full ring-4 ring-cloud ${i % 2 ? 'bg-blue' : 'bg-gold'}`} />
              {m.year && m.year !== '—' && <span className="font-latin text-sm font-semibold text-blue">{m.year}</span>}
              <h3 className="font-display text-2xl text-navy">{t(m.t)}</h3>
              <p className="mt-1 text-ink/60">{t(m.d)}</p>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  )
}
