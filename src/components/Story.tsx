import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { playAbout } from '../animations/story'
import { about } from '../content'
import { useI18n } from '../i18n'

function Lines({ lines }: { lines: readonly string[] }) {
  return (
    <>
      {lines.map((line) => (
        <span className="about__line" key={line}>
          {line.split(' ').map((word, index) => (
            <span className="about__word" key={`${word}-${index}`}>
              <span className="about__in">{word}</span>
            </span>
          ))}
        </span>
      ))}
    </>
  )
}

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
        <h2>
          <Lines lines={t.story.lines} />
        </h2>
        <p className="about__body">
          {lang === 'nl' ? (
            <>Als <strong>leider</strong> in de rijstproductie brengen we verschillende soorten rijst op de markt. We hebben het ook mogelijk gemaakt voor de <strong>boeren</strong> om hun vee te voeden met onze rijst. Als u verder leest, ziet u alle soorten rijst die we op onze velden produceren.</>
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
