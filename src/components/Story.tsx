import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { playAbout } from '../animations/story'
import { about } from '../content'
import { useI18n } from '../i18n'

export function Story() {
  const { lang, t } = useI18n()
  const rootRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => { playAbout(root) }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section className="about" id="story" ref={rootRef}>
      <div className="about__copy about__reveal">
        <p className="about__body">
          {lang === 'nl' ? (
            <>Wij brengen verschillende soorten rijst op de markt. We maken het ook mogelijk voor de boeren om hun vee te voeren met onze rijst. Als je verder leest, zie je allerlei soorten rijst die we op onze velden produceren.</>
          ) : (
            <>As the <strong>leader</strong> in rice production, we bring different kinds of rice to the market. We also made it possible for the <strong>farmers</strong> to feed their cattle with our rice. If you read further, you’ll see all kinds of rice we produce in our fields.</>
          )}
        </p>
      </div>
      <figure className="about__packs">
        <img src={about.image} alt={t.story.alt} width={about.width} height={about.height} loading="lazy" decoding="async" />
      </figure>
    </section>
  )
}
