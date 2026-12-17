import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Heart, Landmark, ShoppingCart, Wheat } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useI18n } from '../i18n'
import './Companies.css'

gsap.registerPlugin(ScrollTrigger)

const companies: { Icon: LucideIcon }[] = [
  { Icon: Landmark },
  { Icon: Wheat },
  { Icon: Heart },
  { Icon: ShoppingCart },
]

const names = {
  en: [
    'Rijstfabrieken Manglie N.V. Headquarters',
    'Landbouw Vliegmaatschappij Manglie NV',
    'Stichting De Welvaart',
    'Manglie Rijstbedrijf Retail Center',
  ],
  nl: [
    'Rijstfabrieken Manglie NV Hoofdkwartier',
    'Landbouw Vliegmaatschappij Manglie NV',
    'Stichting De Welvaart',
    'Manglie Rijstbedrijf Winkelcentrum',
  ],
} as const

export function Companies() {
  const { lang, t } = useI18n()
  const rootRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let context: gsap.Context | null = null
    let inner = 0
    const build = () => {
      context?.revert()
      context = gsap.context(() => {
        const start = Math.max(0, root.offsetTop - window.innerHeight * 0.82)
        gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start,
            toggleActions: 'play none none reverse',
            invalidateOnRefresh: false,
          },
        })
          .from('.firms__title', { y: 16, autoAlpha: 0, duration: 0.5, ease: 'power3.out' })
          .from('.firms__card-in', { y: 22, autoAlpha: 0, duration: 0.55, stagger: 0.1, ease: 'power3.out', immediateRender: true }, '-=0.2')
      }, root)
    }

    const frame = window.requestAnimationFrame(() => {
      inner = window.requestAnimationFrame(build)
    })
    window.addEventListener('resize', build)
    return () => {
      window.cancelAnimationFrame(frame)
      window.cancelAnimationFrame(inner)
      window.removeEventListener('resize', build)
      context?.revert()
    }
  }, [])

  return (
    <section className="firms" id="companies" ref={rootRef} aria-label={t.firms.title}>
      <div className="firms__inner">
        <h2 className="firms__title">{t.firms.title}</h2>
        <div className="firms__grid">
          {companies.map((company, index) => (
            <article className="firms__card" key={names.en[index]}>
              <div className="firms__card-in">
                <company.Icon className="firms__icon" strokeWidth={1.75} aria-hidden="true" />
                <p>{names[lang][index]}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
