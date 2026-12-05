import PageHero from './PageHero'
import { useI18n } from '../lib/i18n'
import { useSite } from '../lib/content'

type Sec = { ar: { h: string; p: string[] }; en: { h: string; p: string[] } }

/** Privacy page: what the site and the clinic collect, why, and who sees it. Plain wording for parents, in both languages. */
const SECTIONS: Sec[] = [
  { ar: { h: 'إيه البيانات اللى بنجمعها', p: ['لما حضرتك تحجز من الموقع أو تبعتلنا رسالة: اسم ولى الأمر، رقم الموبايل، سن الطفل، العملية أو سبب الكشف، الفرع، والميعاد المناسب.', 'مش بنطلب صور للطفل، ولا تقارير طبية من الموقع.'] },
    en: { h: 'What we collect', p: ['When you book on the site or message us: the parent’s name, mobile number, the child’s age, the procedure or reason for the visit, the branch and a preferred time.', 'We never ask for photos of your child or medical reports through the site.'] } },
  { ar: { h: 'بنستخدمها فى إيه', p: ['عشان نأكد الميعاد، ونرد على أسئلتك، ونتابع معاك قبل وبعد الكشف.', 'مش بنبيع بياناتك، ومش بنستخدمها فى إعلانات لحد تانى.'] },
    en: { h: 'How we use it', p: ['To confirm your appointment, answer your questions and follow up before and after the visit.', 'We never sell your data or use it to advertise for anyone else.'] } },
  { ar: { h: 'مين بيشوفها', p: ['فريق العيادة اللى بيرد على الحجوزات، والدكتور.', 'الموقع متخزن على استضافة مؤمّنة، ولوحة التحكم ليها كلمة سر.'] },
    en: { h: 'Who sees it', p: ['The clinic team who handle bookings, and the doctor.', 'The site runs on secured hosting, and the dashboard is password protected.'] } },
  { ar: { h: 'أدوات القياس (الكوكيز)', p: ['لو وافقت، بنستخدم Google Analytics و Meta Pixel عشان نعرف أنهى صفحات وفيديوهات بتفيد الأهالى أكتر.', 'الأدوات دى مش بتعرف اسمك ولا أى بيانات طبية، وتقدر ترفضها من أول زيارة.'] },
    en: { h: 'Measurement tools (cookies)', p: ['If you accept, we use Google Analytics and Meta Pixel to learn which pages and videos help parents most.', 'These tools do not see your name or any medical details, and you can decline them on your first visit.'] } },
  { ar: { h: 'لو عايز تعدّل أو تمسح بياناتك', p: ['كلّمنا على أى رقم من أرقام الفروع، وهنعدّلها أو نمسحها.'] },
    en: { h: 'Changing or deleting your data', p: ['Contact us on either branch number and we will update or delete it.'] } },
]

export default function Privacy() {
  const { lang } = useI18n()
  const { branches } = useSite()
  const ar = lang === 'ar'
  return (
    <>
      <PageHero eyebrow={ar ? 'الخصوصية' : 'Privacy'} title={ar ? 'بياناتك وبيانات طفلك فى أمان' : 'Your family’s data stays safe'}>
        {ar ? 'إيه اللى بنجمعه، وليه، ومين بيشوفه.' : 'What we collect, why, and who sees it.'}
      </PageHero>
      <section className="bg-cloud text-ink"><div className="mx-auto max-w-3xl px-6 py-16 sm:py-24">
        {SECTIONS.map(s => { const x = ar ? s.ar : s.en; return (
          <div key={x.h} className="mb-10">
            <h2 className="mb-3 font-display text-2xl text-navy">{x.h}</h2>
            {x.p.map(p => <p key={p} className="mb-2 leading-relaxed text-ink/80">{p}</p>)}
          </div>) })}
        <ul className="mt-6 space-y-1 text-sm text-ink/70">
          {branches.map(b => <li key={b.id}>{ar ? b.name.ar : b.name.en}: <bdi dir="ltr">{b.phone}</bdi></li>)}
        </ul>
      </div></section>
    </>
  )
}
