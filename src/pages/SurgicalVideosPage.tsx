import { useMemo, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { Search, TriangleAlert, X } from 'lucide-react'
import PageHero from './PageHero'
import VideoCard from '../components/site/VideoCard'
import { useI18n } from '../lib/i18n'
import { useSite, viewsOf } from '../lib/content'
import { fold } from '../lib/arabic'

const PAGE = 24
type Sort = 'views' | 'new'

/**
 * Detailed operation videos from the doctor's second YouTube channel (synced from Dashboard → YouTube videos).
 * Meant for adults and doctors, so it carries a notice and stays off until the clinic turns it on.
 */
export default function SurgicalVideosPage() {
  const { lang } = useI18n()
  const ar = lang === 'ar'
  const { surgical } = useSite()
  const [q, setQ] = useState('')
  const [sort, setSort] = useState<Sort>('new')
  const [shown, setShown] = useState(PAGE)
  const list = useMemo(() => {
    const needle = fold(q.trim())
    const hits = needle ? surgical.videos.filter(v => fold(`${v.title.ar} ${v.title.en}`).includes(needle)) : surgical.videos
    return sort === 'views' ? [...hits].sort((a, b) => viewsOf(b) - viewsOf(a)) : [...hits].sort((a, b) => (b.published ?? '').localeCompare(a.published ?? ''))
  }, [surgical.videos, q, sort])

  if (!surgical.show) return <Navigate to="/videos" replace />
  const sorts: [Sort, string][] = [['new', ar ? 'الأحدث' : 'Newest'], ['views', ar ? 'الأكثر مشاهدة' : 'Most watched']]

  return (
    <>
      <PageHero eyebrow={ar ? 'من غرفة العمليات' : 'From the operating room'} title={ar ? 'العمليات بالتفصيل' : 'Operations in detail'}>
        {ar ? `${surgical.videos.length} فيديو من قناة الدكتور التانية، بتشرح خطوات العمليات جوه غرفة العمليات.` : `${surgical.videos.length} videos from the doctor's second channel, showing operations step by step.`}
      </PageHero>
      <section className="bg-cloud pb-28 pt-12 text-ink">
        <div className="mx-auto max-w-7xl px-6">
          <p className="mb-10 flex items-start gap-3 rounded-2xl bg-[#fff4d6] p-5 text-[#163e7a]">
            <TriangleAlert className="mt-0.5 size-5 shrink-0" />
            {ar
              ? 'الفيديوهات دى للكبار والمتخصصين، وفيها مشاهد جراحية حقيقية. لو حضرتك ولى أمر وعايز تفهم العملية ببساطة، صفحة الفيديوهات العادية أنسب.'
              : 'These videos are for adults and medical professionals and show real surgical footage. If you are a parent looking for a simple explanation, the main videos page is a better fit.'}
          </p>
          <div className="mb-10 flex flex-wrap items-center gap-4">
            <div className="relative min-w-[16rem] flex-1">
              <Search className="pointer-events-none absolute start-5 top-1/2 size-5 -translate-y-1/2 text-ink/40" />
              <input value={q} onChange={e => { setQ(e.target.value); setShown(PAGE) }} placeholder={ar ? 'دوّر على عملية…' : 'Search an operation…'}
                className="w-full rounded-full border border-ink/10 bg-white py-4 pe-12 ps-14 outline-none transition focus:border-blue focus:ring-4 focus:ring-blue/15" />
              {q && <button onClick={() => setQ('')} className="absolute end-4 top-1/2 -translate-y-1/2 rounded-full p-1 text-ink/50 hover:bg-mist" aria-label="Clear"><X className="size-4" /></button>}
            </div>
            <div className="flex gap-2 rounded-full bg-white p-1 ring-1 ring-ink/10">
              {sorts.map(([k, label]) => (
                <button key={k} onClick={() => setSort(k)} className={`rounded-full px-5 py-2.5 text-sm transition ${sort === k ? 'bg-navy text-cloud' : 'text-ink/70 hover:bg-mist'}`}>{label}</button>
              ))}
            </div>
          </div>
          {list.length === 0
            ? <p className="py-16 text-center text-ink/60">{ar ? 'مفيش فيديوهات لسه.' : 'No videos yet.'}</p>
            : <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{list.slice(0, shown).map(v => <VideoCard key={v.id} v={v} />)}</div>}
          {shown < list.length && (
            <div className="mt-12 flex justify-center">
              <button onClick={() => setShown(n => n + PAGE)} className="btn-blue">{ar ? `اعرض ${Math.min(PAGE, list.length - shown)} كمان` : `Show ${Math.min(PAGE, list.length - shown)} more`}</button>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
