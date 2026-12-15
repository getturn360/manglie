export const companies = [
  {
    name: 'Manglie’s Rijstbedrijf',
    address: 'Tourtonnelaan 83, Paramaribo',
    phone: '(597) 471717 / (597) 475151',
    fax: '(597) 476649',
    email: 'manglie@gmail.com',
    image: '/contact/contact-rice-company.jpg',
  },
  {
    name: 'Waterloo en Hazard N.V.',
    address: 'Ir. M. N. Ataoellahweg, Nickerie',
    image: '/contact/contact-waterloo.jpg',
  },
  {
    name: 'Rijstfabrieken Manglie N.V.',
    address: 'Karachiweg 2, Nickerie',
    phone: '(597) 231700',
    fax: '(597) 212000',
    email: 'manglie@gmail.com',
    image: '/contact/contact-rice-factory.jpg',
  },
  {
    name: 'Stichting de Welvaart',
    address: 'Middenstandspolder, Nickerie',
    image: '/contact/contact-welvaart.jpg',
  },
  {
    name: 'Landbouw Vliegmaatschappij Manglie',
    address: 'Ir. M. N. Ataoellahweg, Nickerie',
    image: '/contact/contact-aircompany.jpg',
  },
  {
    name: 'Eloni N.V.',
    address: 'Middenstandspolder, Nickerie',
    image: '/contact/contact-eloni.jpg',
  },
] as const

export function telHref(value: string) {
  return `tel:+${value.replace(/\D/g, '')}`
}
