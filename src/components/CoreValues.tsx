import { useLanguage } from '../context/LanguageContext'
import { img } from '../lib/asset'
import { SectionTitle } from './ui'

export default function CoreValues() {
  const { t } = useLanguage()
  return (
    <section className="bg-mist py-20 sm:py-24">
      <div className="container-x">
        <SectionTitle>{t.values.title}</SectionTitle>
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-5">
          {t.values.items.map((item) => (
            <article
              key={item.title}
              className="flex flex-col items-center rounded-2xl border border-stone/70 bg-white p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-brand/10 to-cyan/10">
                <img src={img(item.image)} alt={item.title} className="h-12 w-12 object-contain" loading="lazy" />
              </div>
              <h3 className="text-base font-bold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate">{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
