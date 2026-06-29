import type { ReactNode } from 'react'

export function SectionTitle({ children, sub }: { children: ReactNode; sub?: string }) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      <h2 className="text-3xl font-bold sm:text-4xl">{children}</h2>
      <span className="mx-auto mt-4 block h-1 w-16 rounded-full bg-gradient-to-r from-brand to-cyan" />
      {sub && <p className="mt-5 text-base text-slate">{sub}</p>}
    </div>
  )
}

export function CheckIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" className={className} aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M16.7 5.3a1 1 0 0 1 0 1.4l-7.5 7.5a1 1 0 0 1-1.4 0L3.3 9.7a1 1 0 1 1 1.4-1.4l3.3 3.3 6.8-6.8a1 1 0 0 1 1.4 0Z"
        clipRule="evenodd"
      />
    </svg>
  )
}

export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
          <span className="text-[15px] leading-relaxed text-slate">{item}</span>
        </li>
      ))}
    </ul>
  )
}
