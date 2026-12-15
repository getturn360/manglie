import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { logo } from '../content'
import { useI18n } from '../i18n'

type LoaderProps = {
  onDone: () => void
}

export function Loader({ onDone }: LoaderProps) {
  const { t } = useI18n()
  const rootRef = useRef<HTMLDivElement>(null)
  const timelineRef = useRef<gsap.core.Timeline | null>(null)
  const done = useRef(false)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const finish = () => {
      if (done.current) return
      done.current = true
      onDone()
    }

    const timeline = gsap.timeline({ onComplete: finish })
    timelineRef.current = timeline
    timeline.from('.loader__mark', { clipPath: 'inset(0 100% 0 0)', duration: 1.05, ease: 'power4.inOut' }, 0.15)
    timeline.from('.loader__rule', { scaleX: 0, transformOrigin: 'left center', duration: 0.7, ease: 'power3.inOut' }, 0.35)
    timeline.from('.loader__name', { y: 16, autoAlpha: 0, duration: 0.6, ease: 'power3.out' }, 0.7)
    timeline.to(root, { yPercent: -100, duration: 1.05, ease: 'power4.inOut' }, 1.7)

    return () => { timeline.kill() }
  }, [onDone])

  const skip = () => {
    timelineRef.current?.progress(1)
  }

  return (
    <div className="loader" ref={rootRef} role="dialog" aria-label="Manglie">
      <div className="loader__inner">
        <span className="loader__rule" />
        <img className="loader__mark" src={logo} alt="Manglie" />
        <p className="loader__name">Rijstfabrieken Manglie NV</p>
      </div>
      <button className="loader__skip" type="button" onClick={skip}>{t.loader.skip}</button>
    </div>
  )
}
