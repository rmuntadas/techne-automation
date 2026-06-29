import { useLanguage } from '../context/LanguageContext'
import { img } from '../lib/asset'

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} className="h-6 w-6">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} className="h-6 w-6">
      <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" strokeLinejoin="round" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  )
}
function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm6 0h3.8v1.7h.05c.53-1 1.83-2.05 3.76-2.05C20.6 8.65 22 10.3 22 13.6V21h-4v-6.6c0-1.57-.03-3.6-2.2-3.6-2.2 0-2.54 1.72-2.54 3.49V21H9V9Z" />
    </svg>
  )
}

export default function Contact() {
  const { t } = useLanguage()
  const c = t.contact
  return (
    <section id="contact" className="relative overflow-hidden bg-ink py-20 text-white sm:py-24">
      {/* full-bleed photo (restored from the original site) */}
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${img('cta-bg.jpg')})` }}
      />
      {/* brand-tinted overlay keeps the photo visible while preserving brand color */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand/90 to-brand-dark/90" />
      <div className="pointer-events-none absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
      <div className="container-x relative grid gap-12 lg:grid-cols-2 lg:items-center">
        <div>
          <h2 className="text-3xl font-bold text-white sm:text-4xl">{c.title}</h2>
          <span className="mt-4 block h-1 w-16 rounded-full bg-white/60" />
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/85">{c.body}</p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-white/85">{c.outro}</p>
          <a
            href={`mailto:${c.email}`}
            className="mt-8 inline-block rounded-full bg-white px-8 py-3 text-sm font-bold text-brand shadow-lg transition-transform hover:-translate-y-0.5"
          >
            {c.cta}
          </a>
        </div>

        <div className="grid gap-4">
          <ContactCard icon={<MailIcon />} label={c.emailLabel} value={c.email} href={`mailto:${c.email}`} />
          <ContactCard icon={<PinIcon />} label={c.locationLabel} value={c.location} />
          <ContactCard
            icon={<LinkedInIcon />}
            label={c.linkedinLabel}
            value={t.footer.founderName}
            href={c.linkedin}
            external
          />
        </div>
      </div>
    </section>
  )
}

function ContactCard({
  icon,
  label,
  value,
  href,
  external,
}: {
  icon: React.ReactNode
  label: string
  value: string
  href?: string
  external?: boolean
}) {
  const inner = (
    <div className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur transition-colors hover:bg-white/15">
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white">{icon}</span>
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-wide text-white/60">{label}</p>
        <p className="truncate text-[15px] font-semibold text-white">{value}</p>
      </div>
    </div>
  )
  if (!href) return inner
  return (
    <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {inner}
    </a>
  )
}
