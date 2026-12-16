import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { playFooter } from '../animations/later'
import { company, established, logo, nav, products } from '../content'
import { useI18n } from '../i18n'
import { scrollToId, useLenis } from '../motion'

const year = new Date().getFullYear()

export function Footer() {
  const { t } = useI18n()
  const lenis = useLenis()
  const rootRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const context = gsap.context(() => playFooter(root), root)
    return () => context.revert()
  }, [])

  const go = (id: string) => (event: { preventDefault: () => void }) => {
    event.preventDefault()
    scrollToId(lenis, id)
  }

  return (
    <footer className="footer" ref={rootRef}>
      <div className="footer__top">
        <a href="/#home" onClick={go('home')} aria-label={t.homeLabel}>
          <img src={logo} alt="Manglie" />
        </a>
        <p>{company}</p>
        <p>{t.footer.established} {established}</p>
      </div>
      <div className="footer__cols">
        <div>
          <h2>{t.footer.explore}</h2>
          <a href="/#home" onClick={go('home')}>{t.nav.home}</a>
          {nav.map(([, id]) => (
            <a key={id} href={`/#${id}`} onClick={go(id)}>{t.nav[id]}</a>
          ))}
        </div>
        <div>
          <h2>{t.footer.products}</h2>
          {products.map((product) => (
            <a key={product.id} href="/#products" onClick={go('products')}>{product.title}</a>
          ))}
        </div>
        <div>
          <h2>{t.footer.company}</h2>
          <p>{company}</p>
          <p>{t.footer.blurb}</p>
          <a href="/#contact" onClick={go('contact')}>{t.footer.enquiries}</a>
        </div>
      </div>
      <div className="footer__base">
        <span>© {year} {company}</span>
        <span>{t.footer.established} {established}</span>
      </div>
    </footer>
  )
}
