import { useEffect, useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { img } from '../lib/asset'

export default function Header() {
  const { t, lang, setLang } = useLanguage()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { id: 'home', label: t.nav.home },
    { id: 'expertise', label: t.nav.expertise },
    { id: 'industries', label: t.nav.industries },
    { id: 'services', label: t.nav.services },
    { id: 'about', label: t.nav.about },
  ]

  const headerShell = scrolled
    ? 'bg-white/95 shadow-md backdrop-blur supports-[backdrop-filter]:bg-white/80'
    : 'bg-white/70 backdrop-blur'

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${headerShell}`}>
      <div className="container-x flex h-16 items-center justify-between gap-4 md:h-20">
        <a href="#home" className="flex shrink-0 items-center" onClick={() => setOpen(false)}>
          <img src={img('logo.png')} alt="Techne Automation" className="h-10 w-auto md:h-12" />
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className="text-sm font-semibold text-ink/80 transition-colors hover:text-brand"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <LangSwitch lang={lang} setLang={setLang} />
          <a
            href="#contact"
            className="hidden rounded-full bg-brand px-5 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-brand-dark hover:shadow-md sm:inline-block"
          >
            {t.nav.contact}
          </a>
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-ink lg:hidden"
          >
            <span className="relative block h-4 w-6">
              <span className={`absolute left-0 top-0 h-0.5 w-6 bg-current transition-transform ${open ? 'translate-y-1.5 rotate-45' : ''}`} />
              <span className={`absolute left-0 top-1.5 h-0.5 w-6 bg-current transition-opacity ${open ? 'opacity-0' : ''}`} />
              <span className={`absolute left-0 top-3 h-0.5 w-6 bg-current transition-transform ${open ? '-translate-y-1.5 -rotate-45' : ''}`} />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`overflow-hidden border-t border-stone/60 bg-white lg:hidden ${open ? 'max-h-96' : 'max-h-0'} transition-[max-height] duration-300`}>
        <nav className="container-x flex flex-col py-3">
          {[...links, { id: 'contact', label: t.nav.contact }].map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={() => setOpen(false)}
              className="border-b border-stone/40 py-3 text-sm font-semibold text-ink/80 last:border-0 hover:text-brand"
            >
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}

function LangSwitch({ lang, setLang }: { lang: 'en' | 'es'; setLang: (l: 'en' | 'es') => void }) {
  return (
    <div className="flex items-center rounded-full border border-stone bg-white p-0.5 text-xs font-bold">
      {(['en', 'es'] as const).map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          className={`rounded-full px-2.5 py-1 uppercase transition-colors ${
            lang === code ? 'bg-brand text-white' : 'text-ink/60 hover:text-ink'
          }`}
        >
          {code}
        </button>
      ))}
    </div>
  )
}
