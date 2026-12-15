import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { playClose } from '../animations/later'
import { useI18n } from '../i18n'
import { EnquiryForm } from './EnquiryForm'

export function Close() {
  const { t } = useI18n()
  const rootRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const context = gsap.context(() => playClose(root), root)
    return () => context.revert()
  }, [])

  return (
    <section className="home-contact" id="contact" ref={rootRef}>
      <span className="home-contact__orb home-contact__orb--soft" aria-hidden="true" />
      <div className="home-contact__layout">
        <div className="home-contact__copy">
          <h2 className="home-contact__title">{t.contact.title}</h2>
          <p className="home-contact__sub">{t.contact.sub}</p>
        </div>
        <EnquiryForm variant="home" />
      </div>
    </section>
  )
}
