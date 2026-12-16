import { useEffect, useLayoutEffect, useRef } from 'react'
import { playOperations } from '../animations/operations'
import { operations } from '../content'
import { useI18n } from '../i18n'
import { ProductionFlow } from './ProductionFlow'

export function Operations() {
  const { t } = useI18n()
  const rootRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const name = root.querySelector('.ops__now-name')
    const num = root.querySelector('.ops__now-num')
    if (!name || !num) return
    const index = Number(num.textContent) - 1
    const slide = root.querySelectorAll<HTMLElement>('.ops__slide')[index]
    if (slide?.dataset.title) name.textContent = slide.dataset.title
  }, [t])

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const media = playOperations(root)
    return () => media.revert()
  }, [])

  return (
    <>
    <section className="ops" id="operations" ref={rootRef} aria-label={t.operations.label}>
      <div className="ops__pin">
        <div className="ops__track">
          {operations.map((item, index) => (
            <article
              className={`ops__slide ${index % 2 ? 'ops__slide--flip' : ''}`}
              key={item.id}
              data-title={t.operations.items[item.id].title}
            >
              <figure className="ops__media">
                <img
                  src={item.image}
                  alt={t.operations.items[item.id].alt}
                  width={item.width}
                  height={item.height}
                  draggable={false}
                  loading="lazy"
                  decoding="async"
                />
              </figure>
              <div className="ops__copy">
                <p className="ops__kicker">{t.operations.label}</p>
                <p className="ops__index">
                  <span>{item.number}</span>
                  <i />
                </p>
                <h2>{t.operations.items[item.id].title}</h2>
                <p>{t.operations.items[item.id].text}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="ops__hud" aria-hidden="true">
          <p className="ops__now">
            <span className="ops__now-num">01</span>
            <span className="ops__now-name">{t.operations.items.beginning.title}</span>
          </p>
          <div className="ops__bar"><span /></div>
          <p className="ops__hint"><span>{t.operations.scroll}</span><i /></p>
        </div>
      </div>
    </section>
    <ProductionFlow />
    </>
  )
}
