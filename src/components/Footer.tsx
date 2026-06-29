import { useLanguage } from '../context/LanguageContext'
import { img } from '../lib/asset'

export default function Footer() {
  const { t } = useLanguage()
  return (
    <footer className="bg-ink py-14 text-white/70">
      <div className="container-x grid gap-10 md:grid-cols-3">
        <div>
          <img src={img('logo.png')} alt="Techne Automation" className="h-12 w-auto brightness-0 invert" />
          <p className="mt-5 text-sm font-semibold text-white">{t.footer.founderName}</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed">{t.footer.founderBio}</p>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-wide text-white">{t.footer.officeTitle}</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a href={`mailto:${t.contact.email}`} className="hover:text-cyan">
                {t.contact.email}
              </a>
            </li>
            <li>{t.contact.location}</li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-wide text-white">{t.footer.socialTitle}</h4>
          <div className="mt-4 flex gap-3">
            <a
              href={t.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-brand"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm6 0h3.8v1.7h.05c.53-1 1.83-2.05 3.76-2.05C20.6 8.65 22 10.3 22 13.6V21h-4v-6.6c0-1.57-.03-3.6-2.2-3.6-2.2 0-2.54 1.72-2.54 3.49V21H9V9Z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div className="container-x mt-10 border-t border-white/10 pt-6">
        <p className="text-xs text-white/50">{t.footer.rights}</p>
      </div>
    </footer>
  )
}
