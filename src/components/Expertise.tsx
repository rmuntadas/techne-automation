import { useLanguage } from '../context/LanguageContext'
import { img } from '../lib/asset'
import { BulletList, SectionTitle } from './ui'

export default function Expertise() {
  const { t } = useLanguage()
  return (
    <section id="expertise" className="bg-white py-20 sm:py-24">
      <div className="container-x">
        <SectionTitle>{t.expertise.title}</SectionTitle>
        <div className="space-y-16">
          {t.expertise.items.map((item, i) => {
            const flip = i % 2 === 1
            return (
              <div key={item.title} className="grid items-center gap-10 lg:grid-cols-2">
                <div className={`relative ${flip ? 'lg:order-2' : ''}`}>
                  <div className="absolute -inset-3 -z-10 rounded-3xl bg-gradient-to-br from-brand/10 to-cyan/10" />
                  <img
                    src={img(item.image)}
                    alt={item.title}
                    className="aspect-[3/2] w-full rounded-2xl object-cover shadow-lg"
                    loading="lazy"
                  />
                </div>
                <div className={flip ? 'lg:order-1' : ''}>
                  <span className="text-sm font-bold uppercase tracking-wide text-brand">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-2 text-2xl font-bold">{item.title}</h3>
                  <div className="mt-5">
                    <BulletList items={item.bullets} />
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
