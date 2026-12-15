import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { products } from '../content'
import { useI18n } from '../i18n'

type EnquiryFormProps = {
  variant: 'home' | 'page'
}

export function EnquiryForm({ variant }: EnquiryFormProps) {
  const { t } = useI18n()
  const [product, setProduct] = useState('general')
  const [status, setStatus] = useState('')

  useEffect(() => {
    const onPick = (event: Event) => {
      const name = (event as CustomEvent<string>).detail
      if (name) setProduct(name)
    }
    window.addEventListener('manglie-product', onPick)
    return () => window.removeEventListener('manglie-product', onPick)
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
    const name = String(data.get('name') ?? '').trim()
    setStatus(`${t.contact.thanksLead}, ${name}. ${t.contact.thanks}`)
    form.reset()
    setProduct('general')
  }

  return (
    <form className={`enquiry-form enquiry-form--${variant}`} id="enquiry" onSubmit={submit} noValidate>
      <div className="enquiry-form__grid">
        <label>{t.contact.name}
          <input name="name" type="text" required autoComplete="name" />
        </label>
        <label>{t.contact.email}
          <input name="email" type="email" required autoComplete="email" />
        </label>
        <label className="enquiry-form__wide">{t.contact.interest}
          <select name="product" value={product} onChange={(event) => setProduct(event.target.value)}>
            <option value="general">{t.contact.general}</option>
            {products.map((item) => <option key={item.id} value={item.title}>{item.title}</option>)}
          </select>
        </label>
        <label className="enquiry-form__wide">{t.contact.message}
          <textarea name="message" required rows={4} />
        </label>
      </div>
      <button className="enquiry-form__submit" type="submit">{t.contact.send}</button>
      <p className="enquiry-form__status" aria-live="polite">{status}</p>
    </form>
  )
}
