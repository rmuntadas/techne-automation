import { useLanguage } from '../context/LanguageContext'
import { CheckIcon } from './ui'

export default function IntroSupport() {
  const { t } = useLanguage()
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center">
        <div>
          <h2 className="text-3xl font-bold sm:text-4xl">{t.intro.title}</h2>
          <span className="mt-4 block h-1 w-16 rounded-full bg-gradient-to-r from-brand to-cyan" />
          <p className="mt-6 text-base text-slate">{t.intro.lead}</p>
          <div className="mt-6 space-y-4">
            {t.intro.paragraphs.map((p) => (
              <p key={p} className="text-base leading-relaxed text-slate">
                {p}
              </p>
            ))}
          </div>
          <a
            href="#contact"
            className="mt-8 inline-block rounded-full bg-brand px-7 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-brand-dark hover:shadow-md"
          >
            {t.intro.cta}
          </a>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2">
          {t.intro.bullets.map((b) => (
            <li
              key={b}
              className="flex items-start gap-3 rounded-2xl border border-stone/70 bg-mist p-5 transition-shadow hover:shadow-md"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand/10">
                <CheckIcon className="h-5 w-5 text-brand" />
              </span>
              <span className="text-[15px] font-semibold leading-snug text-ink">{b}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
