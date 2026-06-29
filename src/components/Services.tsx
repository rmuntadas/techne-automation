import { useLanguage } from '../context/LanguageContext'
import { img } from '../lib/asset'
import { BulletList, SectionTitle } from './ui'

export default function Services() {
  const { t } = useLanguage()
  return (
    <section id="services" className="bg-mist py-20 sm:py-24">
      <div className="container-x">
        <SectionTitle>{t.services.title}</SectionTitle>
        <div className="space-y-7">
          {t.services.items.map((item, i) => {
            const flip = i % 2 === 1
            return (
              <article
                key={item.title}
                className="grid items-center gap-8 rounded-3xl border border-stone/70 bg-white p-7 shadow-sm transition-shadow hover:shadow-lg sm:p-9 lg:grid-cols-5"
              >
                <div className={`lg:col-span-2 ${flip ? 'lg:order-2' : ''}`}>
                  <div className="flex items-center justify-center rounded-2xl bg-gradient-to-br from-brand/5 to-cyan/10 p-6">
                    <img
                      src={img(item.image)}
                      alt={item.title}
                      className="h-44 w-full object-contain"
                      loading="lazy"
                    />
                  </div>
                </div>
                <div className={`lg:col-span-3 ${flip ? 'lg:order-1' : ''}`}>
                  <h3 className="text-xl font-bold sm:text-2xl">{item.title}</h3>
                  <p className="mt-3 text-[15px] text-slate">{item.lead}</p>
                  <div className="mt-5">
                    <BulletList items={item.bullets} />
                  </div>
                  <a
                    href="#contact"
                    className="mt-6 inline-block rounded-full bg-brand px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
                  >
                    {t.services.cta}
                  </a>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
