import { useLanguage } from '../context/LanguageContext'
import { img } from '../lib/asset'

export default function Hero() {
  const { t } = useLanguage()
  return (
    <section id="home" className="relative overflow-hidden bg-ink text-white">
      {/* full-bleed header photo (restored from the original site) */}
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${img('hero-bg.jpg')})` }}
      />
      {/* dark overlay so the headline and product image stay readable over the photo */}
      <div className="pointer-events-none absolute inset-0 bg-ink/75" />

      {/* decorative gradient field */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-brand/30 blur-3xl" />
        <div className="absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-cyan/20 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
            backgroundSize: '46px 46px',
          }}
        />
      </div>

      <div className="container-x relative grid items-center gap-12 pb-20 pt-28 md:pb-28 md:pt-36 lg:grid-cols-2">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-cyan">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
            {t.hero.eyebrow}
          </span>
          <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] text-white sm:text-5xl">
            {t.hero.title}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
            {t.hero.body}
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="rounded-full bg-brand px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/30 transition-all hover:bg-brand-dark hover:shadow-xl"
            >
              {t.hero.cta}
            </a>
            <a
              href="#services"
              className="rounded-full border border-white/25 px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              {t.nav.services}
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 -z-10 rounded-3xl bg-gradient-to-br from-brand/40 to-cyan/20 blur-2xl" />
          <img
            src={img(t.hero.image)}
            alt=""
            className="mx-auto w-full max-w-lg drop-shadow-2xl"
            loading="eager"
          />
        </div>
      </div>
    </section>
  )
}
