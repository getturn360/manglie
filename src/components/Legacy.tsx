import { useLayoutEffect, useRef } from 'react'
import type { MouseEvent } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useI18n } from '../i18n'
import './Legacy.css'

gsap.registerPlugin(ScrollTrigger)

export function Legacy() {
  const { t } = useI18n()
  const rootRef = useRef<HTMLElement>(null)
  const copy = t.legacy

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const context = gsap.context(() => {
      gsap.from('.legacy__row', {
        y: 28,
        autoAlpha: 0,
        duration: 0.8,
        stagger: 0.16,
        ease: 'power3.out',
        scrollTrigger: { trigger: root, start: 'top 78%', toggleActions: 'play none none reverse' },
      })
    }, root)
    return () => context.revert()
  }, [])

  const open = (path: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    window.location.assign(path)
  }

  return (
    <section className="legacy" id="legacy" ref={rootRef} aria-label={copy.title}>
      <div className="legacy__head">
        <p className="legacy__kicker"><span />{copy.kicker}</p>
        <h2 className="legacy__title">{copy.title}</h2>
        <p className="legacy__slogan">{copy.slogan}</p>
      </div>

      <div className="legacy__row">
        <div className="legacy__copy">
          <p>{copy.lead}</p>
          <a className="legacy__btn" href="/#operations" onClick={open('/#operations')}>{copy.operation}</a>
        </div>
        <figure className="legacy__media">
          <img src="/about/manglie-building.jpg" alt={copy.buildingAlt} width={1600} height={1067} />
        </figure>
      </div>

      <div className="legacy__row legacy__row--flip">
        <figure className="legacy__media">
          <img src="/manglie-ofc.avif" alt={copy.officeAlt} width={1200} height={800} />
        </figure>
        <div className="legacy__copy">
          <p>{copy.quality}</p>
          <p>{copy.ethic}</p>
          <a className="legacy__btn" href="/about" onClick={open('/about')}>{copy.about}</a>
        </div>
      </div>
    </section>
  )
}
