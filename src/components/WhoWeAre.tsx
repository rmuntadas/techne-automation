import { useLanguage } from '../context/LanguageContext'
import { img } from '../lib/asset'

export default function WhoWeAre() {
  const { t } = useLanguage()
  return (
    <section id="about" className="bg-white py-20 sm:py-24">
      <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center">
        <div className="relative">
          <div className="absolute -inset-3 -z-10 rounded-3xl bg-gradient-to-br from-brand/10 to-cyan/10" />
          <img
            src={img(t.who.image)}
            alt={t.who.title}
            className="aspect-[4/3] w-full rounded-2xl object-cover shadow-lg"
            loading="lazy"
          />
        </div>
        <div>
          <h2 className="text-3xl font-bold sm:text-4xl">{t.who.title}</h2>
          <span className="mt-4 block h-1 w-16 rounded-full bg-gradient-to-r from-brand to-cyan" />
          <div className="mt-6 space-y-4">
            {t.who.paragraphs.map((p) => (
              <p key={p} className="text-base leading-relaxed text-slate">
                {p}
              </p>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border-l-4 border-brand bg-mist p-6">
            <h3 className="text-lg font-bold">{t.techne.title}</h3>
            <div className="mt-3 space-y-3">
              {t.techne.paragraphs.map((p) => (
                <p key={p} className="text-sm leading-relaxed text-slate">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
