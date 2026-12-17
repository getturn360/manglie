import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { Close } from './components/Close'
import { Companies } from './components/Companies'
import { Cursor } from './components/Cursor'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Legacy } from './components/Legacy'
import { Loader } from './components/Loader'
import { Navbar } from './components/Navbar'
import { Operations } from './components/Operations'
import { Products } from './components/Products'
import { Story } from './components/Story'
import { Why } from './components/Why'
import { LanguageProvider, useI18n } from './i18n'
import { LenisContext, prefersReducedMotion } from './motion'
import './App.css'

const AboutPage = lazy(() => import('./components/AboutPage').then((module) => ({ default: module.AboutPage })))
const ContactPage = lazy(() => import('./components/ContactPage').then((module) => ({ default: module.ContactPage })))
const ProductsPage = lazy(() => import('./components/ProductsPage').then((module) => ({ default: module.ProductsPage })))

export default function App() {
  const page = useMemo(() => {
    const path = window.location.pathname.replace(/\/$/, '')
    if (path === '/about') return 'about'
    if (path === '/contact') return 'contact'
    if (path === '/products') return 'products'
    return 'home'
  }, [])
  const reduced = useMemo(() => prefersReducedMotion(), [])
  const hashed = useMemo(() => window.location.hash.length > 1, [])
  const [ready, setReady] = useState(reduced || hashed)
  const [lenis, setLenis] = useState<Lenis | null>(null)
  const finish = useCallback(() => setReady(true), [])

  useEffect(() => {
    document.body.style.overflow = ready ? '' : 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [ready])

  useEffect(() => {
    if (!ready) return
    const refresh = () => ScrollTrigger.refresh()
    const frame = window.requestAnimationFrame(refresh)
    window.addEventListener('load', refresh)
    document.fonts?.ready.then(refresh)

    if (reduced) {
      return () => {
        window.cancelAnimationFrame(frame)
        window.removeEventListener('load', refresh)
      }
    }

    const instance = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      autoRaf: false,
    })
    instance.on('scroll', ScrollTrigger.update)
    const tick = (time: number) => instance.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    setLenis(instance)
    const again = window.requestAnimationFrame(refresh)

    return () => {
      window.cancelAnimationFrame(frame)
      window.cancelAnimationFrame(again)
      window.removeEventListener('load', refresh)
      gsap.ticker.remove(tick)
      instance.destroy()
      setLenis(null)
    }
  }, [ready, reduced])

  useEffect(() => {
    if (!ready) return
    const id = window.location.hash.replace('#', '')
    if (!id) return
    const el = document.getElementById(id)
    if (!el) return
    const frame = window.requestAnimationFrame(() => {
      if (lenis) lenis.scrollTo(el, { immediate: true })
      else el.scrollIntoView()
    })
    return () => window.cancelAnimationFrame(frame)
  }, [lenis, ready])

  useEffect(() => {
    const bar = document.querySelector<HTMLElement>('.progress span')
    if (!bar || reduced) return
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const progress = max > 0 ? window.scrollY / max : 0
      bar.style.transform = `scaleX(${progress})`
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [reduced, ready])

  return (
    <LanguageProvider>
    <LenisContext.Provider value={lenis}>
      <SkipLink />
      <div className="progress" aria-hidden="true"><span /></div>
      {!ready && <Loader onDone={finish} />}
      {ready && !reduced && <Cursor />}
      <Navbar visible={ready} />
      <main>
        {page === 'about' ? <Suspense fallback={null}><AboutPage /></Suspense> : page === 'contact' ? <Suspense fallback={null}><ContactPage /></Suspense> : page === 'products' ? <Suspense fallback={null}><ProductsPage /></Suspense> : (
          <>
            <Hero alive={ready} />
            <Legacy />
            <Operations />
            <Story />
            <Products />
            <Why />
            <Companies />
            <Close />
          </>
        )}
      </main>
      <Footer />
    </LenisContext.Provider>
    </LanguageProvider>
  )
}

function SkipLink() {
  const { t } = useI18n()
  return <a className="skip" href="/#home">{t.skip}</a>
}
