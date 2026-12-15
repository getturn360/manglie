import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { playCommitment } from '../animations/later'
import { media } from '../content'

export function Commitment() {
  const rootRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => { playCommitment(root) }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section className="commit" id="commitment" ref={rootRef}>
      <div className="commit__copy">
        <p className="kicker kicker--gold"><span />Our commitment</p>
        <h2 className="commit__title">
          <span className="line"><span className="line__in">Growing Beyond</span></span>
          <span className="line"><span className="line__in">Boundaries.</span></span>
        </h2>
        <p>Rijstfabrieken Manglie NV was established in 1950. The work has a simple name and a careful practice: select the grain well, prepare it consistently, and carry that rice to kitchens beyond a single shore.</p>
        <p>The pack is the promise you can hold.</p>
      </div>
      <figure className="commit__photo">
        <img src={media.aerial} alt="Wide rice paddies under a pale sky" loading="lazy" />
      </figure>
    </section>
  )
}
