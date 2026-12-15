import { createContext, useContext, useEffect, useState } from 'react'
import type Lenis from 'lenis'

export const FINE_DESKTOP = '(min-width: 1000px) and (pointer: fine)'

export const LenisContext = createContext<Lenis | null>(null)

export function useLenis() {
  return useContext(LenisContext)
}

export function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function useFineDesktop() {
  const [fine, setFine] = useState(() => window.matchMedia(FINE_DESKTOP).matches)

  useEffect(() => {
    const media = window.matchMedia(FINE_DESKTOP)
    const update = () => setFine(media.matches)
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  return fine
}

export function scrollToId(lenis: Lenis | null, id: string) {
  const target = document.getElementById(id)
  if (!target) {
    window.location.assign(id === 'home' ? '/#home' : `/#${id}`)
    return
  }
  if (lenis) lenis.scrollTo(target, { offset: -88 })
  else target.scrollIntoView()
}

export function fallbackSrc(src: string) {
  return (event: { currentTarget: HTMLImageElement }) => {
    const image = event.currentTarget
    if (image.dataset.fallback === 'true') return
    image.dataset.fallback = 'true'
    image.src = src
  }
}
