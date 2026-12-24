import { useI18n } from '../../lib/i18n'
import { useSite } from '../../lib/content'

/** The place a branch's Google Maps link points at (its ?query=), its coordinates (short maps.app.goo.gl links), or its address */
function placeOf(b: { map?: string; lat?: number; lng?: number; address: { ar: string; en: string } }) {
  try {
    const q = b.map ? new URL(b.map).searchParams.get('query') : null
    if (q) return q
  } catch {
    /* not a URL */
  }
  if (b.lat && b.lng) return `${b.lat},${b.lng}`
  return b.address.en || b.address.ar
}

/** An embedded Google map for each branch (place search, no API key needed). Loads only when scrolled near. */
export default function BranchMaps() {
  const { lang } = useI18n()
  const { branches } = useSite()
  if (!branches.length) return null
  return (
    <section className="bg-sand pb-28 text-ink sm:pb-36">
      <div className="mx-auto grid max-w-7xl gap-5 px-6 lg:grid-cols-2">
        {branches.map((b) => (
          <figure key={b.id} className="overflow-hidden rounded-[2rem] border border-ink/10 bg-white">
            <iframe
              title={`${lang === 'ar' ? 'خريطة' : 'Map'}: ${b.name[lang]}`}
              src={`https://www.google.com/maps?output=embed&hl=${lang}&q=${encodeURIComponent(placeOf(b))}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-[320px] w-full border-0"
              allowFullScreen
            />
            <figcaption className="px-5 py-3 text-sm text-ink/70">{b.name[lang]} · {b.address[lang]}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
