import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { logo } from '../content'
import { useI18n } from '../i18n'
import { scrollToId, useLenis } from '../motion'
import { Magnetic } from './Magnetic'

type NavbarProps = {
  visible: boolean
}

function NetherlandsFlag() {
  return (
    <svg viewBox="0 0 22 15" aria-hidden="true">
      <rect width="22" height="15" fill="#fff" />
      <rect width="22" height="5" fill="#AE1C28" />
      <rect y="10" width="22" height="5" fill="#21468B" />
    </svg>
  )
}

function EnglishFlag() {
  return (
    <svg viewBox="0 0 22 15" aria-hidden="true">
      <rect width="22" height="15" fill="#fff" />
      <rect x="9" width="4" height="15" fill="#CF142B" />
      <rect y="5.5" width="22" height="4" fill="#CF142B" />
    </svg>
  )
}

function LangFlags() {
  const { lang, setLang, t } = useI18n()
  return (
    <div className="nav__langs" role="group" aria-label={t.language}>
      <button type="button" className={`nav__lang ${lang === 'nl' ? 'is-selected' : ''}`} aria-pressed={lang === 'nl'} aria-label="Nederlands" onClick={() => setLang('nl')}>
        <NetherlandsFlag />
      </button>
      <button type="button" className={`nav__lang ${lang === 'en' ? 'is-selected' : ''}`} aria-pressed={lang === 'en'} aria-label="English" onClick={() => setLang('en')}>
        <EnglishFlag />
      </button>
    </div>
  )
}

export function Navbar({ visible }: NavbarProps) {
  const { t } = useI18n()
  const lenis = useLenis()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!lenis) return
    if (open) lenis.stop()
    else lenis.start()
  }, [lenis, open])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const go = (id: string) => {
    setOpen(false)
    if (document.getElementById(id)) {
      window.setTimeout(() => scrollToId(lenis, id), 40)
      return
    }
    window.location.assign(id === 'home' ? '/#home' : `/#${id}`)
  }

  const openPage = (path: '/about' | '/contact' | '/products') => {
    setOpen(false)
    if (window.location.pathname.replace(/\/$/, '') === path) {
      window.scrollTo(0, 0)
      return
    }
    window.location.assign(path)
  }

  const openContact = () => openPage('/contact')
  const openAbout = () => openPage('/about')

  const menu = [
    { id: 'home', href: '/#home' },
    { id: 'products', href: '/products' },
    { id: 'operations', href: '/#operations' },
    { id: 'about', href: '/about' },
    { id: 'contact', href: '/contact' },
  ] as const

  const follow = (id: (typeof menu)[number]['id']) => {
    if (id === 'about') openAbout()
    else if (id === 'contact') openContact()
    else if (id === 'products') openPage('/products')
    else go(id)
  }

  const enquire = () => {
    setOpen(false)
    if (document.getElementById('enquiry')) {
      window.setTimeout(() => scrollToId(lenis, 'enquiry'), 40)
      return
    }
    window.location.assign('/#contact')
  }

  return (
    <header className={`nav ${visible ? 'is-on' : ''} ${scrolled ? 'is-solid' : ''}`}>
      <a className="nav__logo" href="/#home" aria-label={t.homeLabel} onClick={(event) => { event.preventDefault(); go('home') }}>
        <img src={logo} alt="" />
      </a>
      <nav className="nav__links" aria-label="Primary">
        {menu.map((item) => (
          <a
            key={item.id}
            href={item.href}
            onClick={(event) => { event.preventDefault(); follow(item.id) }}
          >{t.nav[item.id]}</a>
        ))}
      </nav>
      <LangFlags />
      <Magnetic>
        <a className="btn btn--gold nav__cta" href="/#contact" onClick={(event) => { event.preventDefault(); enquire() }}>{t.nav.enquire}</a>
      </Magnetic>
      <button className="nav__menu" type="button" aria-label={t.openMenu} aria-expanded={open} onClick={() => setOpen(true)}>
        <Menu size={20} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            className="nav__sheet is-open"
            initial={{ clipPath: 'circle(0% at calc(100% - 46px) 46px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 46px) 46px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 46px) 46px)' }}
            transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="nav__sheet-bar">
              <img src={logo} alt="" />
              <div className="nav__sheet-tools">
                <LangFlags />
                <button type="button" aria-label={t.closeMenu} onClick={() => setOpen(false)}><X size={20} /></button>
              </div>
            </div>
            {menu.map((item, index) => (
              <motion.a
                key={item.id}
                href={item.href}
                initial={{ y: 24, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.16 + index * 0.05, duration: 0.55 }}
                onClick={(event) => { event.preventDefault(); follow(item.id) }}
              >
                {t.nav[item.id]}
              </motion.a>
            ))}
            <motion.a
              className="btn btn--gold"
              href="/#contact"
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.48, duration: 0.55 }}
              onClick={(event) => { event.preventDefault(); enquire() }}
            >
              {t.nav.enquire}
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
