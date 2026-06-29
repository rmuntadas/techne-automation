import { useLanguage } from '../context/LanguageContext'
import { img } from '../lib/asset'

const icons = [
  // industry expertise
  'M3 21h18M5 21V7l7-4 7 4v14M9 9h2m-2 4h2m4-4h2m-2 4h2',
  // long-term support
  'M12 21s-7-4.35-9.5-8.5A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6.5C19 16.65 12 21 12 21Z',
  // innovation
  'M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2h6c0-.8.4-1.5 1-2A7 7 0 0 0 12 2Z',
]

export default function WhyChooseUs() {
  const { t } = useLanguage()
  return (
    <section className="relative overflow-hidden bg-ink py-20 text-white sm:py-24">
      {/* full-bleed photo (restored from the original site) behind a dark overlay */}
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${img('why-choose-us.jpg')})` }}
      />
      <div className="pointer-events-none absolute inset-0 bg-ink/80" />

      <div className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-brand/20 blur-3xl" />
      <div className="container-x relative">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">{t.why.title}</h2>
          <span className="mx-auto mt-4 block h-1 w-16 rounded-full bg-gradient-to-r from-brand to-cyan" />
          <p className="mt-5 text-white/70">{t.why.lead}</p>
        </div>
        <div className="grid gap-7 md:grid-cols-3">
          {t.why.items.map((item, i) => (
            <div
              key={item.title}
              className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur transition-colors hover:border-brand/50"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand to-cyan">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="h-7 w-7 text-white">
                  <path d={icons[i]} strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <h3 className="mt-6 text-xl font-bold text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/70">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
