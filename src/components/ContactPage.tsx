import { useLayoutEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import gsap from 'gsap'
import { playContactPage } from '../animations/later'
import { companies, telHref } from '../companies'
import { useI18n } from '../i18n'
import './ContactPage.css'

export function ContactPage() {
  const { t } = useI18n()
  const rootRef = useRef<HTMLElement>(null)
  const [status, setStatus] = useState('')

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const context = gsap.context(() => playContactPage(root), root)
    return () => context.revert()
  }, [])

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.checkValidity()) {
      form.reportValidity()
      setStatus(t.contact.invalid)
      return
    }
    const data = new FormData(form)
    const name = String(data.get('firstName') ?? '').trim()
    setStatus(`${t.contact.thanksLeadVisit}, ${name}. ${t.contact.thanksVisit}`)
    form.reset()
  }

  return (
    <article className="page-contact" ref={rootRef}>
      <header className="page-hero contact-hero">
        <div className="page-hero__copy">
          <h1 className="page-hero__title">{t.contact.title}</h1>
          <p className="page-hero__sub">{t.contact.sub}</p>
        </div>
      </header>
      <section className="company-showcase" aria-label={t.contact.companies}>
        <div className="company-grid">
          {companies.map((company) => (
            <article className="company-card" key={company.name}>
              <div className="company-card__media">
                <img src={company.image} alt={company.name} width={1200} height={800} loading="lazy" decoding="async" />
              </div>
              <div className="company-card__body">
                <h2>{company.name}</h2>
                <p className="company-card__address">{company.address}</p>
                {'phone' in company && (
                  <p className="company-card__row">
                    <span className="company-card__label">{t.contact.tel}</span>
                    <span>
                      {company.phone.split(' / ').map((part, index) => (
                        <span key={part}>
                          {index > 0 ? ' / ' : null}
                          <a href={telHref(part)}>{part}</a>
                        </span>
                      ))}
                    </span>
                  </p>
                )}
                {'fax' in company && (
                  <p className="company-card__row">
                    <span className="company-card__label">{t.contact.fax}</span>
                    <span>{company.fax}</span>
                  </p>
                )}
                {'email' in company && (
                  <p className="company-card__row">
                    <span className="company-card__label">{t.contact.emailLabel}</span>
                    <a href={`mailto:${company.email}`}>{company.email}</a>
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="page-visit" aria-label={t.contact.form}>
        <p className="page-visit__copy">{t.contact.visit}</p>
        <form className="page-visit__form" id="enquiry" onSubmit={submit} noValidate>
          <div className="page-visit__names">
            <label>{t.contact.firstName}
              <input name="firstName" type="text" required autoComplete="given-name" />
            </label>
            <label>{t.contact.lastName}
              <input name="lastName" type="text" required autoComplete="family-name" />
            </label>
          </div>
          <label>{t.contact.emailLabel}
            <input name="email" type="email" required autoComplete="email" />
          </label>
          <label>{t.contact.message}
            <textarea name="message" required rows={5} />
          </label>
          <button type="submit">{t.contact.sendShort}</button>
          <p className="page-visit__status" aria-live="polite">{status}</p>
        </form>
      </section>
    </article>
  )
}
