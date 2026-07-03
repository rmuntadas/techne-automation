import { useLanguage } from '../context/LanguageContext'
import { img } from '../lib/asset'
import { SectionTitle } from './ui'

export default function Industries() {
  const { t } = useLanguage()
  return (
    <section id="industries" className="bg-mist py-20 sm:py-24">
      <div className="container-x">
        <SectionTitle sub={t.industries.subtitle}>{t.industries.title}</SectionTitle>
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {t.industries.items.map((item) => (
            <article
              key={item.name}
              className="group flex flex-col rounded-2xl border border-stone/70 bg-white p-7 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="mx-auto mb-5 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-brand to-cyan shadow-md shadow-brand/20 transition-transform duration-300 group-hover:scale-105">
                <img src={img(item.image)} alt={item.name} className="h-14 w-14 object-contain" loading="lazy" />
              </div>
              <h3 className="text-lg font-bold">{item.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate">{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
