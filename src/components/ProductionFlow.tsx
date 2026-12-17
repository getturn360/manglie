import { useLayoutEffect, useRef, type ComponentType, type SVGProps } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Globe, Leaf, MapPin, Tractor, Warehouse, Wheat } from 'lucide-react'
import { useI18n } from '../i18n'
import './ProductionFlow.css'

gsap.registerPlugin(ScrollTrigger)

type GlyphProps = SVGProps<SVGSVGElement>

function Seeds({ className }: GlyphProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
      <ellipse cx="8.2" cy="10" rx="2.2" ry="3.3" transform="rotate(-28 8.2 10)" />
      <ellipse cx="14.6" cy="9.2" rx="2.2" ry="3.3" transform="rotate(22 14.6 9.2)" />
      <ellipse cx="11.6" cy="16" rx="2.2" ry="3.3" transform="rotate(6 11.6 16)" />
    </svg>
  )
}

function Hub({ className }: GlyphProps) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M24 18.5V10M27.2 20.6l7.2-4.2M27.4 26.2l7.2 4.2M24 28.5v8.2M20.6 26.2 13.4 30.4M20.4 20.6 13.2 16.4" />
      <circle cx="24" cy="24" r="4.4" fill="currentColor" stroke="none" />
      <circle cx="24" cy="6.5" r="3.1" fill="currentColor" stroke="none" />
      <circle cx="38.5" cy="14" r="3.1" fill="currentColor" stroke="none" />
      <circle cx="38.5" cy="34" r="3.1" fill="currentColor" stroke="none" />
      <circle cx="24" cy="41.5" r="3.1" fill="currentColor" stroke="none" />
      <circle cx="9.5" cy="34" r="3.1" fill="currentColor" stroke="none" />
      <circle cx="9.5" cy="14" r="3.1" fill="currentColor" stroke="none" />
    </svg>
  )
}

const stages: { label: string; Icon: ComponentType<GlyphProps>; place: string; tilt: string }[] = [
  { label: 'Tillage', Icon: Tractor, place: 'tillage', tilt: 'tilt-l' },
  { label: 'Seeding', Icon: Seeds, place: 'seeding', tilt: 'tilt-sl' },
  { label: 'Harvesting', Icon: Wheat, place: 'harvesting', tilt: 'tilt-0' },
  { label: 'Drying & Peeling', Icon: Leaf, place: 'drying', tilt: 'tilt-sr' },
  { label: 'Stocking', Icon: Warehouse, place: 'stocking', tilt: 'tilt-r' },
]

export function ProductionFlow() {
  const { t } = useI18n()
  const diagram = t.operations.diagram
  const rootRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let context: gsap.Context | null = null
    let inner = 0
    const build = () => {
      context?.revert()
      context = gsap.context(() => {
        const top = root.offsetTop - window.innerHeight * 0.78
        const bottom = root.offsetTop + root.offsetHeight - window.innerHeight * 0.7
        gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: Math.max(0, top),
            end: Math.max(top + 1, bottom),
            scrub: 0.4,
            invalidateOnRefresh: false,
          },
        })
          .from('.cycle__orb-in--prod', { scale: 0.9, autoAlpha: 0, duration: 0.55, ease: 'power3.out' })
          .from('.cycle__badge', { scale: 0.84, autoAlpha: 0, duration: 0.42, stagger: 0.1, ease: 'power3.out', immediateRender: true }, '-=0.15')
          .from('.cycle__node .cycle__glyph', { scale: 0.72, autoAlpha: 0, duration: 0.32, stagger: 0.1, ease: 'power2.out', immediateRender: true }, '<0.06')
          .from('.cycle__label', { autoAlpha: 0, duration: 0.3, stagger: 0.1, ease: 'power2.out', immediateRender: true }, '<')
          .from('.cycle__bridge-line', { scaleY: 0, transformOrigin: 'top center', duration: 0.55, ease: 'power2.inOut', immediateRender: true })
          .from('.cycle__orb-in--dist', { scale: 0.9, autoAlpha: 0, duration: 0.45, ease: 'power3.out', immediateRender: true })
          .from('.cycle__end-in', { y: 16, autoAlpha: 0, duration: 0.42, stagger: 0.12, ease: 'power3.out', immediateRender: true })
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
    <section className="cycle" ref={rootRef} aria-label="Production and distribution">
      <div className="cycle__board">
        <div className="cycle__fan">
          <p className="cycle__kicker">Operation</p>
          <div className="cycle__orb cycle__orb--prod">
            <div className="cycle__orb-in cycle__orb-in--prod">
              <span className="cycle__cap" aria-hidden="true" />
              <Wheat className="cycle__glyph cycle__glyph--hub" strokeWidth={1.75} aria-hidden="true" />
              <span className="cycle__word">{diagram.production}</span>
            </div>
          </div>

          {stages.map((stage) => {
            const Icon = stage.Icon
            return (
              <div className={`cycle__node cycle__node--${stage.place}`} key={stage.label}>
                <div className={`cycle__tilt cycle__tilt--${stage.tilt}`}>
                  <div className="cycle__badge">
                    <span className="cycle__badge-cap" aria-hidden="true" />
                    <div className="cycle__node-in">
                      <span className="cycle__face">
                        <Icon className="cycle__glyph" strokeWidth={1.75} aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </div>
                <span className="cycle__label">{diagram[stage.place as keyof typeof diagram]}</span>
              </div>
            )
          })}
        </div>

        <div className="cycle__bridge" aria-hidden="true">
          <span className="cycle__bridge-line" />
        </div>

        <div className="cycle__dist">
          <div className="cycle__orb cycle__orb--dist">
            <div className="cycle__orb-in cycle__orb-in--dist">
              <span className="cycle__cap" aria-hidden="true" />
              <Hub className="cycle__glyph cycle__glyph--hub" />
              <span className="cycle__word">{diagram.distribution}</span>
            </div>
          </div>
          <div className="cycle__ends">
            <article className="cycle__end">
              <div className="cycle__end-in">
                <div className="cycle__tilt cycle__tilt--tilt-l">
                  <div className="cycle__badge">
                    <span className="cycle__badge-cap" aria-hidden="true" />
                    <div className="cycle__node-in">
                      <span className="cycle__face">
                        <MapPin className="cycle__glyph" strokeWidth={1.75} aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </div>
                <span className="cycle__label">{diagram.local}</span>
              </div>
            </article>
            <article className="cycle__end">
              <div className="cycle__end-in">
                <div className="cycle__tilt cycle__tilt--tilt-r">
                  <div className="cycle__badge">
                    <span className="cycle__badge-cap" aria-hidden="true" />
                    <div className="cycle__node-in">
                      <span className="cycle__face">
                        <Globe className="cycle__glyph" strokeWidth={1.75} aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </div>
                <span className="cycle__label">{diagram.export}</span>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}
