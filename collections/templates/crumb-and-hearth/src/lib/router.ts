import { useEffect, useState } from 'react'

export type Route =
  | { name: 'feed' }
  | { name: 'question'; slug: string | null }
  | { name: 'topic'; slug: string | null }
  | { name: 'write'; slug: string | null }
  | { name: 'reputation' }

export function parseHash(hash: string): Route {
  const clean = hash.replace(/^#/, '').split('?')[0] ?? ''
  if (clean === '' || clean === '/' || clean === '/index.html') return { name: 'feed' }
  const trimmed = clean.startsWith('/') ? clean.slice(1) : clean
  const [section, slugPart] = trimmed.split('/')
  const slug = slugPart ? decodeURIComponent(slugPart) : null
  switch (section) {
    case 'question':
      return { name: 'question', slug }
    case 'topic':
      return { name: 'topic', slug }
    case 'write':
      return { name: 'write', slug }
    case 'reputation':
      return { name: 'reputation' }
    default:
      return { name: 'feed' }
  }
}

export function hrefFor(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`
  return normalized === '/' ? '#/' : `#${normalized}`
}

export function navigate(path: string): void {
  const target = hrefFor(path)
  if (window.location.hash === target) {
    window.dispatchEvent(new HashChangeEvent('hashchange'))
  } else {
    window.location.hash = target
  }
}

export function useHashRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash))
  useEffect(() => {
    const onChange = () => setRoute(parseHash(window.location.hash))
    window.addEventListener('hashchange', onChange)
    window.addEventListener('popstate', onChange)
    return () => {
      window.removeEventListener('hashchange', onChange)
      window.removeEventListener('popstate', onChange)
    }
  }, [])
  return route
}
