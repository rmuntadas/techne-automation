export interface Content {
  nav: { home: string; expertise: string; industries: string; services: string; about: string; contact: string }
  hero: { eyebrow: string; title: string; body: string; cta: string; image: string }
  intro: { title: string; lead: string; bullets: string[]; paragraphs: string[]; cta: string }
  industries: { title: string; subtitle: string; items: { name: string; image: string; body: string }[] }
  expertise: { title: string; items: { title: string; image: string; bullets: string[] }[] }
  services: { title: string; cta: string; items: { title: string; image: string; lead: string; bullets: string[] }[] }
  why: { title: string; lead: string; items: { title: string; body: string }[] }
  who: { title: string; image: string; paragraphs: string[] }
  techne: { title: string; paragraphs: string[] }
  values: { title: string; items: { title: string; image: string; body: string }[] }
  contact: {
    title: string
    body: string
    outro: string
    emailLabel: string
    email: string
    locationLabel: string
    location: string
    linkedinLabel: string
    linkedin: string
    cta: string
  }
  footer: { founderName: string; founderBio: string; officeTitle: string; socialTitle: string; rights: string }
}

export type Lang = 'en' | 'es'
