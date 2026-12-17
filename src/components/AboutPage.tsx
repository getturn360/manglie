import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { playAboutPage } from '../animations/later'
import { aboutImages } from '../aboutContent'
import { useI18n } from '../i18n'

function FactIcon({ id }: { id: 'rice' | 'people' | 'countries' }) {
  if (id === 'rice') {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M24 44V16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M24 36c-7-1-10-6-11-12 6 1 9 5 11 12Zm0 0c7-1 10-6 11-12-6 1-9 5-11 12Z" fill="currentColor" />
        <path d="M24 27c-6-1-8-5-9-10 5 1 7 4 9 10Zm0 0c6-1 8-5 9-10-5 1-7 4-9 10Z" fill="currentColor" />
        <path d="M24 18c-4 0-6-3-7-7 4 1 6 3 7 7Zm0 0c4 0 6-3 7-7-4 1-6 3-7 7Z" fill="currentColor" />
      </svg>
    )
  }
  if (id === 'people') {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="16" r="5" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="12" cy="18" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="36" cy="18" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M16 36c0-5 3.5-8 8-8s8 3 8 8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M6 36c.4-4 2.6-6.5 6-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M42 36c-.4-4-2.6-6.5-6-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="24" r="14" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M10 24h28M24 10c4 4 6 9 6 14s-2 10-6 14c-4-4-6-9-6-14s2-10 6-14Z" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  )
}

function FactFigure({ value }: { value: string }) {
  const ref = useRef<HTMLParagraphElement>(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    el.textContent = value
    const match = /^(\d+)(.*)$/.exec(value)
    if (!match || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const target = Number(match[1])
    const suffix = match[2]
    el.textContent = `0${suffix}`
    const proxy = { n: 0 }
    const tween = gsap.to(proxy, {
      n: target,
      duration: 1.45,
      ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      onUpdate: () => {
        el.textContent = `${Math.round(proxy.n)}${suffix}`
      },
    })
    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [value])

  return <p className="about-fact__figure" ref={ref}>{value}</p>
}

export function AboutPage() {
  const { t } = useI18n()
  const aboutCopy = t.about
  const rootRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const context = gsap.context(() => playAboutPage(root), root)
    return () => context.revert()
  }, [])

  return (
    <article className="about-page" ref={rootRef}>
      <header className="about-hero">
        <img className="about-hero__bg" src="/ofc2.avif" alt={aboutCopy.buildingAlt} fetchPriority="high" decoding="async" />
        <div className="about-hero__content">
          <h1 className="about-hero__title">{aboutCopy.heroTitle}</h1>
        </div>
      </header>

      <section className="about-story" aria-label="About Us">
        <div className="about-split">
          <p className="about-reveal about-copy">{aboutCopy.history}</p>
          <figure className="about-photo about-photo--portrait about-reveal">
            <img src={aboutImages.statue} alt={aboutCopy.statueAlt} loading="lazy" decoding="async" />
          </figure>
        </div>
      </section>

      <section className="about-legacy">
        <div className="about-legacy__inner">
          <h2 className="about-reveal about-legacy__title">{aboutCopy.legacyTitle}</h2>
          <div className="about-split about-split--flip">
            <div className="about-reveal">
              <p className="about-copy">{aboutCopy.legacyLead}</p>
              <p className="about-copy">{aboutCopy.legacyBody}</p>
            </div>
            <figure className="about-photo about-photo--wide about-reveal">
              <img src={aboutImages.ceo} alt={aboutCopy.ceoAlt} loading="lazy" decoding="async" />
            </figure>
          </div>
        </div>
      </section>

      <section className="about-values">
        <div className="about-split">
          <div className="about-reveal">
            <h2>{aboutCopy.missionTitle}</h2>
            <p className="about-copy">{aboutCopy.values}</p>
          </div>
          <figure className="about-photo about-photo--wide about-reveal">
            <img src={aboutImages.production} alt={aboutCopy.productionAlt} loading="lazy" decoding="async" />
          </figure>
        </div>
      </section>

      <section className="about-sluis" aria-label="De Sluis">
        <div className="about-split about-split--flip">
          <div className="about-reveal">
            <h2>{aboutCopy.sluisTitle}</h2>
            <p className="about-copy">{aboutCopy.sluis}</p>
          </div>
          <figure className="about-photo about-photo--portrait about-reveal">
            <img src={aboutImages.cocoa} alt={aboutCopy.cocoaAlt} loading="lazy" decoding="async" />
          </figure>
        </div>
      </section>

      <section className="about-facts" aria-label={aboutCopy.factsTitle}>
        <h2 className="about-reveal">{aboutCopy.factsTitle}</h2>
        <div className="about-facts__grid">
          {aboutCopy.facts.map((fact) => (
            <article key={fact.id} className={`about-fact about-fact--${fact.tone} about-reveal`}>
              <span className="about-fact__icon">
                <FactIcon id={fact.id} />
              </span>
              <FactFigure value={fact.figure} />
              <p className="about-fact__line">
                {fact.before}
                {fact.figure}
                {fact.after}
              </p>
            </article>
          ))}
        </div>
      </section>
    </article>
  )
}
