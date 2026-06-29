// Resolve a public/images asset against Vite's configured base path so the
// URLs stay correct when the site is served from a GitHub Pages subpath.
export function img(name: string): string {
  return `${import.meta.env.BASE_URL}images/${name}`.replace(/\/{2,}/g, '/').replace(':/', '://')
}
