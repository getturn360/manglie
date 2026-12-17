import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import type { PointerEvent as ReactPointerEvent } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { products } from '../content'
import { useI18n } from '../i18n'
import { scrollToId, useLenis } from '../motion'

const COUNT = products.length
const LOOP = [...products, ...products, ...products]
const INTERVAL = 3000
const TRANSITION = 880

export function Products() {
  const rootRef = useRef<HTMLElement>(null)
  const cursorRef = useRef<number>(COUNT)
  const { t } = useI18n()
  const lenis = useLenis()
  const [cursor, setCursor] = useState<number>(COUNT)
  const [animate, setAnimate] = useState(true)
  const [hoverId, setHoverId] = useState<string | null>(null)
  const [still, setStill] = useState(false)
  const drag = useRef({ x: 0, y: 0, armed: false })
  const sync = useRef<() => void>(() => {})

  useEffect(() => {
    cursorRef.current = cursor
  }, [cursor])

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const context = gsap.context(() => {
      gsap.from(root.querySelector('.products__head'), {
        y: 28,
        autoAlpha: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: root, start: 'top 82%', once: true },
      })
    }, root)
    return () => context.revert()
  }, [])

  useEffect(() => {
    const root = rootRef.current
    const carousel = root?.querySelector<HTMLElement>('.showcase')
    if (!root || !carousel) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)')
    let timer = 0
    let inView = false
    let hidden = document.hidden
    let hovering = false
    setStill(motion.matches)

    const stop = () => {
      window.clearTimeout(timer)
      timer = 0
    }
    const start = () => {
      stop()
      if (motion.matches || !inView || hidden || hovering) return
      timer = window.setTimeout(() => {
        timer = 0
        setAnimate(true)
        setCursor((current) => current + 1)
        start()
      }, INTERVAL)
    }
    sync.current = () => {
      hovering = false
      start()
    }

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      start()
    }, { threshold: 0.2 })
    observer.observe(carousel)

    const onMotion = () => {
      setStill(motion.matches)
      start()
    }
    const onVis = () => {
      hidden = document.hidden
      start()
    }
    const onEnter = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      hovering = true
      stop()
    }
    const onLeave = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      hovering = false
      setHoverId(null)
      start()
    }

    motion.addEventListener('change', onMotion)
    document.addEventListener('visibilitychange', onVis)
    if (fine.matches) {
      carousel.addEventListener('pointerenter', onEnter)
      carousel.addEventListener('pointerleave', onLeave)
    }

    return () => {
      stop()
      observer.disconnect()
      motion.removeEventListener('change', onMotion)
      document.removeEventListener('visibilitychange', onVis)
      carousel.removeEventListener('pointerenter', onEnter)
      carousel.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  useEffect(() => {
    if (cursor >= COUNT && cursor < COUNT * 2) return
    const timeout = window.setTimeout(() => {
      setAnimate(false)
      setCursor((current) => {
        let next = current
        while (next >= COUNT * 2) next -= COUNT
        while (next < COUNT) next += COUNT
        return next
      })
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => setAnimate(true))
      })
    }, TRANSITION)
    return () => window.clearTimeout(timeout)
  }, [cursor])

  const go = (direction: number) => {
    if (!direction) return
    setAnimate(true)
    setCursor((current) => current + direction)
    sync.current()
  }

  const goTo = (productIndex: number) => {
    const current = ((cursorRef.current % COUNT) + COUNT) % COUNT
    let diff = productIndex - current
    if (diff > COUNT / 2) diff -= COUNT
    if (diff < -COUNT / 2) diff += COUNT
    go(diff)
  }

  const enquire = (title: string) => {
    window.dispatchEvent(new CustomEvent('manglie-product', { detail: title }))
    scrollToId(lenis, 'contact')
  }

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest('button')) return
    drag.current = { x: event.clientX, y: event.clientY, armed: true }
  }

  const onPointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!drag.current.armed) return
    const dx = event.clientX - drag.current.x
    const dy = event.clientY - drag.current.y
    drag.current.armed = false
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy)) return
    go(dx < 0 ? 1 : -1)
  }

  const active = ((cursor % COUNT) + COUNT) % COUNT
  const product = products[active]
  const shown = t.products.packs[product.id]

  return (
    <section className={`products ${still ? 'is-still' : ''}`} id="products" ref={rootRef} aria-roledescription="carousel" aria-label={t.products.section}>
      <div className="products__head">
        {/* <p className="kicker"><span />{t.products.kicker}</p> */}
        <h2>{t.products.titleBefore}{t.products.titleMark}{t.products.titleAfter}</h2>
        {/* <p>{t.products.intro}</p> */}
      </div>
      <div
        className={`showcase ${animate && !still ? 'is-animated' : ''}`}
        style={{ ['--cursor' as string]: cursor }}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => { drag.current.armed = false }}
      >
        <div className="showcase__viewport">
          <div className="showcase__stage">
            {LOOP.map((item, index) => {
              const distance = index - cursor
              const abs = Math.abs(distance)
              const place = abs === 0 ? 'center' : abs === 1 ? 'side' : 'far'
              const className = `showcase__card ${hoverId === item.id && abs <= 1 ? 'is-hot' : ''}`
              const style = { ['--i' as string]: index }
              const media = (
                <span className="showcase__zoom">
                  <img
                    src={item.image}
                    alt={abs === 0 ? t.products.packs[item.id].alt : ''}
                    width={480}
                    height={480}
                    draggable={false}
                    decoding="async"
                    loading={abs === 0 ? 'eager' : 'lazy'}
                    fetchPriority={abs === 0 ? 'high' : 'low'}
                  />
                </span>
              )
              if (abs !== 1) {
                return (
                  <div
                    key={`${item.id}-${index}`}
                    className={className}
                    data-place={place}
                    style={style}
                    aria-hidden={abs > 0}
                    onPointerEnter={(event) => { if (event.pointerType === 'mouse' && abs === 0) setHoverId(item.id) }}
                    onPointerLeave={() => { if (abs === 0) setHoverId((current) => (current === item.id ? null : current)) }}
                  >
                    {media}
                  </div>
                )
              }
              return (
                <button
                  key={`${item.id}-${index}`}
                  type="button"
                  className={className}
                  data-place={place}
                  style={style}
                  aria-label={`${t.products.show} ${t.products.packs[item.id].title}`}
                  onClick={() => go(distance)}
                  onPointerEnter={(event) => { if (event.pointerType === 'mouse') setHoverId(item.id) }}
                  onPointerLeave={() => setHoverId((current) => (current === item.id ? null : current))}
                >
                  {media}
                </button>
              )
            })}
          </div>
          <button type="button" className="showcase__arrow showcase__arrow--prev" aria-label={t.products.previous} onClick={() => go(-1)}>
            <ChevronLeft size={22} />
          </button>
          <button type="button" className="showcase__arrow showcase__arrow--next" aria-label={t.products.next} onClick={() => go(1)}>
            <ChevronRight size={22} />
          </button>
        </div>
        <div className="showcase__copy" key={product.id} aria-live="polite">
          <p className="showcase__pack">{shown.pack}</p>
          <h3 className="showcase__title">{shown.title}</h3>
          <p className="showcase__text">{shown.text}</p>
          <button type="button" className="showcase__cta" onClick={() => enquire(product.title)}>{t.products.view}</button>
        </div>
        <div className="showcase__dots" role="tablist" aria-label={t.products.dots}>
          {products.map((item, index) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-label={t.products.packs[item.id].title}
              aria-selected={index === active}
              className={index === active ? 'is-on' : ''}
              onClick={() => goTo(index)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
