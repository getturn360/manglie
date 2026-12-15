import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { playWhy } from '../animations/later'
import { useI18n } from '../i18n'

export function Why() {
  const { t } = useI18n()
  const rootRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const context = gsap.context(() => playWhy(root), root)
    return () => context.revert()
  }, [])

  return (
    <section className="why" id="why" ref={rootRef}>
      <div className="why__intro">
        <p className="kicker"><span />{t.why.kicker}</p>
        <h2>{t.why.title}<br /><em>{t.why.emphasis}</em></h2>
      </div>
      <div className="why__layout">
        <div className="why__reasons">
          {t.why.items.map((reason) => (
            <article className="why__item" key={reason.number}>
              <span>{reason.number}</span>
              <div>
                <h3>{reason.title}</h3>
                <p>{reason.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
