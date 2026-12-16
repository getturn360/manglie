import { useLayoutEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import gsap from 'gsap'
import { products } from '../content'
import { countries } from '../countries'
import { useI18n } from '../i18n'

const catalogue = [
  {
    id: 'long-grain-super',
    title: 'Super Rice',
    text: 'This is the most delicious rice. It consists only of whole white grains.',
    pack: '1 KG, 2 KG, 5 KG, 10 KG & 25 KG',
  },
  {
    id: 'semi-super',
    title: 'Semi Super Rice',
    text: 'The semi-super rice is the second best rice after the super-rice. The packaging contains whole and ¾ grains.',
    pack: '1 KG, 2 KG, 5 KG, 10 KG & 25 KG',
  },
  {
    id: 'super-geel',
    title: 'Super Yellow Rice',
    text: 'These whole grains of brownish yellow padi taste different from the normal white semi quality rice.',
    pack: '25 KG',
  },
  {
    id: 'breuk-iii',
    title: 'Broken Rice III',
    text: 'The packaging of broken-rice III contains only half grains, which is still nourishing.',
    pack: '10 KG & 25 KG',
  },
  {
    id: 'breuk-i',
    title: 'Broken Rice I',
    text: 'Broken rice I contains quarter grains and smaller. This specific rice is only useful for chickens, dogs, pigs and many more.',
    pack: '10 KG & 25 KG',
  },
  {
    id: 'slijpmeel',
    title: 'Rice Bran',
    text: 'The result of polishing white rice brings out the best rice for your cows, ducks, pigs and many more cattle.',
    pack: '30 KG',
  },
] as const

const images = Object.fromEntries(products.map((item) => [item.id, item.image]))
const alts = Object.fromEntries(products.map((item) => [item.id, item.alt]))

type Fields = {
  firstName: string
  lastName: string
  email: string
  phone: string
  company: string
  country: string
  packaging: string
  containers: string
}

const empty: Fields = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  company: '',
  country: '',
  packaging: '',
  containers: '',
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function ProductsPage() {
  const { lang } = useI18n()
  const rootRef = useRef<HTMLElement>(null)
  const nl = lang === 'nl'
  const [fields, setFields] = useState<Fields>(empty)
  const [chosen, setChosen] = useState<string[]>([])
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [notice, setNotice] = useState('')

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const context = gsap.context(() => {
      gsap.from(root.querySelectorAll('.catalog__card'), {
        y: 24,
        autoAlpha: 0,
        stagger: 0.08,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: root.querySelector('.catalog__grid'), start: 'top 86%', once: true },
      })
      gsap.from(root.querySelector('.catalog__order'), {
        y: 28,
        autoAlpha: 0,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: { trigger: root.querySelector('.catalog__order'), start: 'top 86%', once: true },
      })
    }, root)
    return () => context.revert()
  }, [])

  const copy = nl
    ? {
        pageTitle: 'Producten',
        packaging: 'Verpakking',
        order: 'Plaats uw bestelling',
        exportOnly: 'Alleen export',
        support: 'Vul het formulier in om een offerte aan te vragen.',
        first: 'Voornaam',
        last: 'Achternaam',
        email: 'E-mail',
        phone: 'Telefoonnummer',
        company: 'Bedrijfsnaam',
        country: 'Land',
        countryPlaceholder: 'Selecteer een land',
        choose: 'Kies uw producten',
        specify: 'Geef de verpakking van elk product op',
        specifyPlaceholder: 'Bijvoorbeeld: 10KG Super Rice',
        containers: 'Hoeveel 20ft containers wilt u bestellen?',
        containersPlaceholder: 'Voer een getal in',
        submit: 'Vraag een offerte aan',
        required: 'Dit veld is verplicht.',
        emailInvalid: 'Voer een geldig e-mailadres in.',
        phoneInvalid: 'Voer een telefoonnummer in.',
        productsRequired: 'Selecteer minstens één product.',
        containersInvalid: 'Voer een positief geheel getal in.',
        unconnected: 'Uw gegevens zijn compleet, maar deze pagina is nog niet gekoppeld aan een e-mailservice, dus de offerte is niet verzonden.',
      }
    : {
        pageTitle: 'Products',
        packaging: 'Packaging',
        order: 'Place Your Order',
        exportOnly: 'Export Only',
        support: 'Please fill in the form to request a quote.',
        first: 'First Name',
        last: 'Last Name',
        email: 'Email',
        phone: 'Phone Number',
        company: 'Company Name',
        country: 'Country',
        countryPlaceholder: 'Select a country',
        choose: 'Choose Your Products',
        specify: 'Please Specify the Packaging of Each Product',
        specifyPlaceholder: 'For example: 10KG Super Rice',
        containers: 'How Many 20ft Containers Do You Wish to Order?',
        containersPlaceholder: 'Enter a number',
        submit: 'Request a Quote',
        required: 'This field is required.',
        emailInvalid: 'Enter a valid email address.',
        phoneInvalid: 'Enter a phone number.',
        productsRequired: 'Select at least one product.',
        containersInvalid: 'Enter a positive whole number.',
        unconnected: 'Your details are complete, but this page is not connected to an email service yet, so the quote was not sent.',
      }

  const set = (key: keyof Fields, value: string) => {
    setFields((current) => ({ ...current, [key]: value }))
    setNotice('')
  }

  const toggle = (id: string) => {
    setChosen((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]))
    setNotice('')
  }

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const next: Record<string, string> = {}
    if (!fields.firstName.trim()) next.firstName = copy.required
    if (!fields.lastName.trim()) next.lastName = copy.required
    if (!fields.email.trim()) next.email = copy.required
    else if (!emailPattern.test(fields.email.trim())) next.email = copy.emailInvalid
    if (!fields.phone.trim() || !/\d/.test(fields.phone)) next.phone = fields.phone.trim() ? copy.phoneInvalid : copy.required
    if (!fields.company.trim()) next.company = copy.required
    if (!fields.country) next.country = copy.required
    if (chosen.length === 0) next.products = copy.productsRequired
    if (!fields.packaging.trim()) next.packaging = copy.required
    if (!/^[1-9]\d*$/.test(fields.containers.trim())) next.containers = fields.containers.trim() ? copy.containersInvalid : copy.required
    setErrors(next)
    setNotice(Object.keys(next).length === 0 ? copy.unconnected : '')
  }

  return (
    <article className="catalog" ref={rootRef}>
      <header className="page-hero catalog__hero">
        <div className="page-hero__copy">
          <h1 className="page-hero__title">{copy.pageTitle}</h1>
        </div>
      </header>
      <div className="catalog__feature">
        <img src="/hero/product.png" alt="Manglie Long Grain Super and Breuk III rice packs" width={1252} height={800} decoding="async" />
        <p>
          {nl ? (
            <>Als <strong>leider</strong> in de rijstproductie brengen we verschillende soorten rijst op de markt. We hebben het ook mogelijk gemaakt voor de <strong>boeren</strong> om hun vee te voeden met onze rijst. Als u verder leest, ziet u alle soorten rijst die we op onze velden produceren.</>
          ) : (
            <>As the <strong>leader</strong> in rice production, we bring different kinds of rice to the market. We also made it possible for the <strong>farmers</strong> to feed their cattle with our rice. If you read further, you’ll see all kinds of rice we produce in our fields.</>
          )}
        </p>
      </div>
      <section className="catalog__grid" aria-label={copy.pageTitle}>
        {catalogue.map((item) => (
          <article className="catalog__card" key={item.id}>
            <div className="catalog__media">
              <img src={images[item.id]} alt={alts[item.id]} width={480} height={480} />
            </div>
            <div className="catalog__body">
              <h2>{item.title}</h2>
              <p>{item.text}</p>
              <p className="catalog__pack"><span>{copy.packaging}</span> {item.pack}</p>
            </div>
          </article>
        ))}
      </section>
      <section className="catalog__order" id="order" aria-labelledby="order-title">
        <div className="catalog__order-copy">
          <h2 id="order-title">{copy.order}</h2>
          <p className="catalog__export">{copy.exportOnly}</p>
          <p>{copy.support}</p>
        </div>
        <form className="catalog__form" onSubmit={submit} noValidate>
          <div className="catalog__row">
            <label>{copy.first}*<input name="firstName" value={fields.firstName} aria-invalid={Boolean(errors.firstName)} onChange={(event) => set('firstName', event.target.value)} />{errors.firstName && <span>{errors.firstName}</span>}</label>
            <label>{copy.last}*<input name="lastName" value={fields.lastName} aria-invalid={Boolean(errors.lastName)} onChange={(event) => set('lastName', event.target.value)} />{errors.lastName && <span>{errors.lastName}</span>}</label>
          </div>
          <div className="catalog__row">
            <label>{copy.email}*<input name="email" type="email" autoComplete="email" value={fields.email} aria-invalid={Boolean(errors.email)} onChange={(event) => set('email', event.target.value)} />{errors.email && <span>{errors.email}</span>}</label>
            <label>{copy.phone}*<input name="phone" type="tel" autoComplete="tel" value={fields.phone} aria-invalid={Boolean(errors.phone)} onChange={(event) => set('phone', event.target.value)} />{errors.phone && <span>{errors.phone}</span>}</label>
          </div>
          <div className="catalog__row">
            <label>{copy.company}*<input name="company" autoComplete="organization" value={fields.company} aria-invalid={Boolean(errors.company)} onChange={(event) => set('company', event.target.value)} />{errors.company && <span>{errors.company}</span>}</label>
            <label>{copy.country}*
              <select name="country" value={fields.country} aria-invalid={Boolean(errors.country)} onChange={(event) => set('country', event.target.value)}>
                <option value="">{copy.countryPlaceholder}</option>
                {countries.map((country) => <option key={country} value={country}>{country}</option>)}
              </select>
              {errors.country && <span>{errors.country}</span>}
            </label>
          </div>
          <fieldset className={errors.products ? 'is-invalid' : ''}>
            <legend>{copy.choose}*</legend>
            <div className="catalog__checks">
              {catalogue.map((item) => (
                <label key={item.id}>
                  <input type="checkbox" name="products" value={item.title} checked={chosen.includes(item.id)} onChange={() => toggle(item.id)} />
                  {item.title}
                </label>
              ))}
            </div>
            {errors.products && <span>{errors.products}</span>}
          </fieldset>
          <label>{copy.specify}*
            <textarea name="packaging" rows={5} placeholder={copy.specifyPlaceholder} value={fields.packaging} aria-invalid={Boolean(errors.packaging)} onChange={(event) => set('packaging', event.target.value)} />
            {errors.packaging && <span>{errors.packaging}</span>}
          </label>
          <label>{copy.containers}*
            <input name="containers" inputMode="numeric" placeholder={copy.containersPlaceholder} value={fields.containers} aria-invalid={Boolean(errors.containers)} onChange={(event) => set('containers', event.target.value)} />
            {errors.containers && <span>{errors.containers}</span>}
          </label>
          <button type="submit">{copy.submit}</button>
          {notice && <p className="catalog__notice" role="status">{notice}</p>}
        </form>
      </section>
    </article>
  )
}
