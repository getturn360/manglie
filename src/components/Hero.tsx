import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { drawHeroFrame, loadHeroFrames, playHeroEntrance, playHeroFrames } from '../animations/hero'
import { heroFrames } from '../content'
import { useI18n } from '../i18n'
import { scrollToId, useLenis } from '../motion'
import { Magnetic } from './Magnetic'

type HeroProps = {
  alive: boolean
}

function Words({ text }: { text: string }) {
  return (
    <span className="line">
      {text.split(' ').map((word, index) => (
        <span className="hero__word" key={`${word}-${index}`}>
          <span className="hero__word-in">{word}</span>
        </span>
      ))}
    </span>
  )
}

export function Hero({ alive }: HeroProps) {
  const rootRef = useRef<HTMLElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const meterRef = useRef<HTMLElement>(null)
  const framesRef = useRef<Array<HTMLImageElement | undefined>>([])
  const repaintRef = useRef<(() => void) | null>(null)
  const { t } = useI18n()
  const lenis = useLenis()
  const [ready, setReady] = useState(false)

  useLayoutEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || canvas.clientWidth < 2) return
    const context = canvas.getContext('2d', { alpha: false })
    if (!context) return
    const ratio = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = Math.round(canvas.clientWidth * ratio)
    canvas.height = Math.round(canvas.clientHeight * ratio)
    context.fillStyle = '#1f419b'
    context.fillRect(0, 0, canvas.width, canvas.height)
  }, [])

  useEffect(() => {
    const frames = new Array<HTMLImageElement | undefined>(heroFrames.length)
    framesRef.current = frames
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let opened = false
    const loader = loadHeroFrames(heroFrames, (image, index, loaded, total) => {
      frames[index] = image
      const meter = meterRef.current
      if (meter) meter.style.transform = `scaleX(${loaded / total})`
      if (index === 0 && canvasRef.current) drawHeroFrame(canvasRef.current, image)
      if (!opened && index === 0) {
        opened = true
        setReady(true)
        if (reduced) queueMicrotask(() => loader.cancel())
      } else {
        repaintRef.current?.()
      }
    })
    return () => {
      loader.cancel()
      repaintRef.current = null
      framesRef.current = []
    }
  }, [])

  useLayoutEffect(() => {
    const root = rootRef.current
    const canvas = canvasRef.current
    const frames = framesRef.current
    if (!root || !canvas || !ready || frames.length === 0) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      const paint = () => { if (frames[0]) drawHeroFrame(canvas, frames[0]) }
      paint()
      window.addEventListener('resize', paint)
      return () => window.removeEventListener('resize', paint)
    }

    let stop = () => {}
    const ctx = gsap.context(() => {
      if (alive) playHeroEntrance(root)
    }, root)
    stop = playHeroFrames(root, canvas, frames, (repaint) => { repaintRef.current = repaint })
    return () => {
      stop()
      ctx.revert()
    }
  }, [alive, ready])

  return (
    <section className={`hero${alive && ready ? ' is-live' : ''}`} id="home" ref={rootRef}>
      <div className="hero__pin">
        <div className="hero__media">
          <canvas ref={canvasRef} className="hero__canvas" aria-hidden="true" />
          {!ready && (
            <p className="hero__loading">
              <span>{t.hero.loading}</span>
              <i className="hero__meter"><b ref={meterRef} /></i>
            </p>
          )}
        </div>
        <div className="hero__overlay">
          <div className="hero__veil" />
          <div className="hero__content">
            <p className="hero__kicker">{t.hero.kicker}</p>
            <h1>
              <Words text={t.hero.line1} />
              <Words text={t.hero.line2} />
            </h1>
            <p className="hero__copy">{t.hero.copy}</p>
            <Magnetic>
              <a className="btn hero__cta" href="/#products" onClick={(event) => { event.preventDefault(); scrollToId(lenis, 'products') }}>
                {t.hero.cta}
              </a>
            </Magnetic>
          </div>
          <a className="hero__scroll" href="/#story" onClick={(event) => { event.preventDefault(); scrollToId(lenis, 'story') }}>
            <span>{t.hero.scroll}</span>
            <i />
          </a>
        </div>
      </div>
    </section>
  )
}
