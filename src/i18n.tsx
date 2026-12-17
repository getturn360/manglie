import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'

export type Lang = 'en' | 'nl'

type Fact = { id: 'rice' | 'people' | 'countries'; before: string; figure: string; after: string; tone: 'blue' | 'yellow' }

export type Copy = {
  metaTitle: string
  skip: string
  language: string
  openMenu: string
  closeMenu: string
  homeLabel: string
  nav: { story: string; products: string; why: string; operations: string; about: string; contact: string; home: string; enquire: string }
  hero: { kicker: string; line1: string; line2: string; copy: string; cta: string; scroll: string; loading: string }
  story: { lines: [string, string]; alt: string }
  products: {
    kicker: string
    titleBefore: string
    titleMark: string
    titleAfter: string
    intro: string
    view: string
    previous: string
    next: string
    show: string
    dots: string
    section: string
    packs: Record<string, { title: string; pack: string; text: string; alt: string }>
  }
  operations: {
    label: string
    scroll: string
    items: Record<string, { title: string; text: string; alt: string }>
    diagram: {
      production: string
      distribution: string
      tillage: string
      seeding: string
      harvesting: string
      drying: string
      stocking: string
      local: string
      export: string
    }
  }
  why: {
    kicker: string
    title: string
    emphasis: string
    items: { number: string; title: string; text: string }[]
  }
  firms: { title: string }
  legacy: {
    kicker: string
    title: string
    lead: string
    operation: string
    quality: string
    ethic: string
    about: string
    slogan: string
    buildingAlt: string
    officeAlt: string
  }
  contact: {
    title: string
    sub: string
    name: string
    email: string
    interest: string
    general: string
    message: string
    send: string
    invalid: string
    thanksLead: string
    thanks: string
    companies: string
    form: string
    visit: string
    firstName: string
    lastName: string
    sendShort: string
    thanksLeadVisit: string
    thanksVisit: string
    tel: string
    fax: string
    emailLabel: string
  }
  footer: { explore: string; products: string; company: string; established: string; blurb: string; enquiries: string }
  about: {
    heroTitle: string
    history: string
    legacyTitle: string
    legacyLead: string
    legacyBody: string
    values: string
    sluisTitle: string
    sluis: string
    missionTitle: string
    factsTitle: string
    buildingAlt: string
    statueAlt: string
    ceoAlt: string
    productionAlt: string
    cocoaAlt: string
    facts: Fact[]
  }
  loader: { skip: string }
}

const en: Copy = {
  metaTitle: 'Manglie — Rooted in Nature',
  skip: 'Skip to content',
  language: 'Language',
  openMenu: 'Open menu',
  closeMenu: 'Close menu',
  homeLabel: 'Manglie home',
  nav: {
    story: 'About Manglie',
    products: 'Products',
    why: 'Why Manglie',
    operations: 'Operations',
    about: 'About Us',
    contact: 'Contact',
    home: 'Home',
    enquire: 'Enquire',
  },
  hero: {
    kicker: 'Rijstfabrieken Manglie NV · Est. 1951',
    line1: 'Rooted in Nature.',
    line2: 'Made for the World.',
    copy: 'Rice selected and prepared for kitchens in the Netherlands and abroad. A quiet standard, held in every pack.',
    cta: 'Explore Products',
    scroll: 'Scroll',
    loading: 'Loading',
  },
  story: {
    lines: ['Different kinds', 'of rice.'],
    alt: 'Manglie Long Grain Super and Breuk III rice packs',
  },
  products: {
    kicker: 'The range',
    titleBefore: 'The ',
    titleMark: 'Quality',
    titleAfter: ' You Can See.',
    intro: 'Six Manglie selections, shown in their original packs.',
    view: 'View Product',
    previous: 'Previous product',
    next: 'Next product',
    show: 'Show',
    dots: 'Products',
    section: 'Manglie products',
    packs: {
      'long-grain-super': {
        title: 'Super Rice',
        pack: '1 KG, 2 KG, 5 KG, 10 KG & 25 KG',
        text: 'This is the most delicious rice. It consists only of whole white grains.',
        alt: 'Manglie Long Grain Super rice in its original yellow 25 kg pack',
      },
      'semi-super': {
        title: 'Semi Super Rice',
        pack: '1 KG, 2 KG, 5 KG, 10 KG & 25 KG',
        text: 'The semi-super rice is the second best rice after the super-rice. The packaging contains whole and ¾ grains.',
        alt: 'Manglie Semi Super rice in its original blue 25 kg pack',
      },
      'super-geel': {
        title: 'Super Yellow Rice',
        pack: '25 KG',
        text: 'These whole grains of brownish yellow padie taste different from the normal white semi quality rice.',
        alt: 'Manglie Super Geel Arroz Amarello rice in its original 25 kilo pack',
      },
      'breuk-iii': {
        title: 'Broken Rice III',
        pack: '10 KG & 25 KG',
        text: 'The packaging of broken-rice III contains only half grains, which is still nourishing.',
        alt: 'Manglie Breuk III rice in its original green 25 kg pack',
      },
      'breuk-i': {
        title: 'Broken Rice I',
        pack: '10 KG & 25 KG',
        text: 'Broken rice I contains quarter grains and smaller. This specific rice is only useful for chickens, dogs, pigs and many more.',
        alt: 'Manglie Breuk I rice in its original red 25 kg pack',
      },
      slijpmeel: {
        title: 'Rice Bran',
        pack: '30 KG',
        text: 'The result of polishing white rice brings out the best rice for your cows, ducks, pigs and many more cattle.',
        alt: 'Manglie Slijpmeel in its original 30 kg pack',
      },
    },
  },
  operations: {
    label: 'Operations',
    scroll: 'Scroll',
    items: {
      beginning: {
        title: 'The Beginning',
        text: 'The journey starts in the field, where the rice is grown before it moves on to be prepared.',
        alt: 'Rice plants ripening in a field at sunrise',
      },
      processing: {
        title: 'Processing',
        text: 'After the harvest, the grain goes through processing — the working stage between the field and the finished selection.',
        alt: 'Processing machines arranged along a mill aisle',
      },
      grading: {
        title: 'Cleaning & Grading',
        text: 'Cleaning and grading sort the grain, so each selection can be set apart before it is packed.',
        alt: 'Two people reviewing rice samples in a Manglie facility',
      },
      packaging: {
        title: 'Packaging',
        text: 'Packaging places the rice into its pack, ready to leave the line.',
        alt: 'Manglie packs moving along a packaging line',
      },
      distribution: {
        title: 'Distribution',
        text: 'Distribution carries the packed rice onward, from the works toward the kitchens that use it.',
        alt: 'Packed Manglie rice being loaded for distribution',
      },
    },
    diagram: {
      production: 'Production',
      distribution: 'Distribution',
      tillage: 'Tillage',
      seeding: 'Seeding',
      harvesting: 'Harvesting',
      drying: 'Drying & Peeling',
      stocking: 'Stocking',
      local: 'Local',
      export: 'Export',
    },
  },
  why: {
    kicker: 'Why Manglie',
    title: 'Quiet Confidence.',
    emphasis: 'Proven by the Grain.',
    items: [
      { number: '01', title: 'Cultivation', text: 'Our journey begins in the fields, where rice is cultivated..' },
      { number: '02', title: 'Production', text: 'From harvesting to drying and processing, we manage the different stages of rice production.' },
      { number: '03', title: 'Stocking', text: 'Our rice products are stocked and prepared for distribution.' },
      { number: '04', title: 'Distribution', text: 'We deliver our rice products to our customers.' },
      { number: '05', title: 'Consumption', text: 'Our rice products are consumed by our customers.' },
    ],
  },
  firms: { title: 'Our Companies' },
  legacy: {
    kicker: '60+ Years',
    title: 'Our Legacy',
    lead: 'We have produced rice with love and care for more than 60 years.',
    operation: 'More About Operation',
    quality: 'Discipline and dedication is our only fuel for consistent quality. This consistent effort for quality and refined production is a result of 60 years of experience and expertise. We are the trusted rice producer of the Caribbean.',
    ethic: 'Our work ethic speaks for itself. A clean and organized company has always been our priority. The soil of Suriname and its fertility is a blessing we pass on to our loyal consumers.',
    about: 'More About Us',
    slogan: 'The Caribbean Rice Giant!',
    buildingAlt: 'Manglie headquarters',
    officeAlt: 'Manglie office reception',
  },
  contact: {
    title: "Let's Connect",
    sub: "We're Here to Help",
    name: 'Name',
    email: 'Email',
    interest: 'Interest',
    general: 'General enquiry',
    message: 'Message',
    send: 'Send enquiry',
    invalid: 'Please complete the required fields.',
    thanksLead: 'Thank you',
    thanks: 'Your enquiry is noted for this visit.',
    companies: 'Manglie companies',
    form: 'Contact form',
    visit: 'If you ever want to take a tour in our company, feel free to call the administration and make an appointment. You can tell us when, with how many people and at what time you want to visit us. We will do our best to give you an unforgettable experience in rice farming and production.',
    firstName: 'First Name',
    lastName: 'Last Name',
    sendShort: 'Send',
    thanksLeadVisit: 'Thank you',
    thanksVisit: 'Your message is noted for this visit.',
    tel: 'Tel',
    fax: 'Fax',
    emailLabel: 'Email',
  },
  footer: {
    explore: 'Explore',
    products: 'Products',
    company: 'Company',
    established: 'Established',
    blurb: 'Rice for kitchens in the Netherlands and abroad.',
    enquiries: 'Enquiries',
  },
  about: {
    heroTitle: 'A Legacy in Rise',
    history: 'Manglie N.V. was established in 1951 by the well respected Mr. Manglie. We have produced rice for more than 60 years. Our company contains more than 120 employees, which makes it possible for us to work, day and night, offering consistent & reliable products. Our goal is to deliver the healthiest and nutritious rice to our market.',
    legacyTitle: 'A Legacy in Rise',
    legacyLead: 'We have taken the responsibility to help you sustain life. Every employee has been embedded with this idea that we serve a larger goal. The current CEO, son of the founder, Imro R. Manglie, has always shown his perfection through proper communication of running a company with precision and cleanliness.',
    legacyBody: 'This is the legacy that is put into motion by Mr. Manglie and his workforce of more than 100 hardworking employees. Every employee has seen a set of challenges during the whole chain of production.',
    values: 'Everyone is treated as an equal and deserves a work environment which serves a larger purpose to be clean, organized and hard working at all times. This is the undying passion of Mr. Imro Manglie. He maintained his ideology since the very beginning of this company which has now become like a landmark for Suriname.',
    sluisTitle: 'De Sluis',
    sluis: "Manglie's successes were crossing borders. During our establishment in the Netherlands, we encountered financial restrictions. To tackle these problems, we conducted a thorough market research. We decided to expand our objectives to transshipment and processing of food products. The cocoa sector happened to be a strategic choice, because our rice silos could also store cocoa beans. De Sluis took birth and functions now as our warehouse to distribute raw cocoa beans as well as packaged rice.",
    missionTitle: 'Mission',
    factsTitle: 'INTERESTING FACTS ABOUT US',
    buildingAlt: 'Manglie company building',
    statueAlt: 'Statue of the founder, Mr. Manglie',
    ceoAlt: 'Imro R. Manglie',
    productionAlt: 'Rice production at Manglie',
    cocoaAlt: 'Cocoa beans',
    facts: [
      { id: 'rice', before: 'We produce ', figure: '600+', after: ' ton rice every week', tone: 'blue' },
      { id: 'people', before: 'We provide job security to ', figure: '150+', after: ' employees', tone: 'yellow' },
      { id: 'countries', before: 'We export rice to ', figure: '9+', after: ' countries globally', tone: 'blue' },
    ],
  },
  loader: { skip: 'Skip' },
}

const nl: Copy = {
  metaTitle: 'Manglie — Geworteld in de natuur',
  skip: 'Ga naar de inhoud',
  language: 'Taal',
  openMenu: 'Menu openen',
  closeMenu: 'Menu sluiten',
  homeLabel: 'Manglie home',
  nav: {
    story: 'Over Manglie',
    products: 'Producten',
    why: 'Waarom Manglie',
    operations: 'Operaties',
    about: 'Over ons',
    contact: 'Contact',
    home: 'Home',
    enquire: 'Aanvragen',
  },
  hero: {
    kicker: 'Rijstfabrieken Manglie NV · Est. 1951',
    line1: 'Geworteld in de natuur.',
    line2: 'Gemaakt voor de wereld.',
    copy: 'Rijst geselecteerd en bereid voor keukens in Nederland en daarbuiten. Een stille standaard, in elke verpakking.',
    cta: 'Ontdek producten',
    scroll: 'Scroll',
    loading: 'Laden',
  },
  story: {
    lines: ['Verschillende soorten', 'rijst.'],
    alt: 'Manglie Long Grain Super en Breuk III rijstverpakkingen',
  },
  products: {
    kicker: 'Het assortiment',
    titleBefore: 'De ',
    titleMark: 'kwaliteit',
    titleAfter: ' die u kunt zien.',
    intro: 'Zes Manglie-selecties, getoond in hun originele verpakkingen.',
    view: 'Bekijk product',
    previous: 'Vorig product',
    next: 'Volgend product',
    show: 'Toon',
    dots: 'Producten',
    section: 'Manglie-producten',
    packs: {
      'long-grain-super': {
        title: 'Super Rijst',
        pack: '1 KG, 2 KG, 5 KG, 10 KG & 25 KG',
        text: 'Dit is de lekkerste rijst. Het bestaat alleen uit hele witte granen.',
        alt: 'Manglie Long Grain Super rijst in de originele gele verpakking van 25 kg',
      },
      'semi-super': {
        title: 'Semi Super Rijst',
        pack: '1 KG, 2 KG, 5 KG, 10 KG & 25 KG',
        text: 'De semi-super rijst is de tweede beste rijst na de super rijst. De verpakking bevat hele en ¾ granen.',
        alt: 'Manglie Semi Super rijst in de originele blauwe verpakking van 25 kg',
      },
      'super-geel': {
        title: 'Super Geel Rijst',
        pack: '25 KG',
        text: 'Deze volle granen van bruingele padie smaken anders dan de normale witte rijst van halve kwaliteit.',
        alt: 'Manglie Super Geel Arroz Amarello rijst in de originele verpakking van 25 kilo',
      },
      'breuk-iii': {
        title: 'Breuk Ⅲ',
        pack: '10 KG & 25 KG',
        text: 'De verpakking van breukrijst Ⅲ bevat slechts halve granen, wat toch voedzaam is.',
        alt: 'Manglie Breuk III rijst in de originele groene verpakking van 25 kg',
      },
      'breuk-i': {
        title: 'Breuk Ⅰ',
        pack: '10 KG & 25 KG',
        text: 'Breukrijst Ⅰ bevat kwartkorrels en kleiner. Deze specifieke rijst is alleen geschikt voor kippen, honden, varkens en nog veel meer.',
        alt: 'Manglie Breuk I rijst in de originele rode verpakking van 25 kg',
      },
      slijpmeel: {
        title: 'Slijpmeel',
        pack: '30 KG',
        text: 'Het resultaat van het polijsten van witte rijst levert de beste rijst op voor uw koeien, doksen, varkens, ganzen.',
        alt: 'Manglie Slijpmeel in de originele verpakking van 30 kg',
      },
    },
  },
  operations: {
    label: 'Operaties',
    scroll: 'Scroll',
    items: {
      beginning: {
        title: 'Het begin',
        text: 'De reis begint op het veld, waar de rijst groeit voordat die verder wordt bereid.',
        alt: 'Rijstplanten die rijpen op een veld bij zonsopkomst',
      },
      processing: {
        title: 'Verwerking',
        text: 'Na de oogst gaat het graan door de verwerking — de werkfase tussen het veld en de afgewerkte selectie.',
        alt: 'Verwerkingsmachines langs een gang in de molen',
      },
      grading: {
        title: 'Schonen en sorteren',
        text: 'Schonen en sorteren scheiden het graan, zodat elke selectie apart gezet kan worden voordat die wordt verpakt.',
        alt: 'Twee personen bekijken rijstmonsters in een Manglie-vestiging',
      },
      packaging: {
        title: 'Verpakken',
        text: 'Bij het verpakken gaat de rijst in de verpakking, klaar om de lijn te verlaten.',
        alt: 'Manglie-verpakkingen op een verpakkingslijn',
      },
      distribution: {
        title: 'Distributie',
        text: 'Distributie brengt de verpakte rijst verder, van het bedrijf naar de keukens die haar gebruiken.',
        alt: 'Verpakte Manglie-rijst die wordt geladen voor distributie',
      },
    },
    diagram: {
      production: 'Productie',
      distribution: 'Distributie',
      tillage: 'Grond-bewerking',
      seeding: 'Zaaien',
      harvesting: 'Oogsten',
      drying: 'Drogen & Pellen',
      stocking: 'Bewaren',
      local: 'Lokaal',
      export: 'Export',
    },
  },
  why: {
    kicker: 'Waarom Manglie',
    title: 'Stille zekerheid.',
    emphasis: 'Bewezen door de graankorrel.',
    items: [
      { number: '01', title: 'Teelt', text: 'Onze reis begint op de velden, waar rijst wordt verbouwd..' },
      { number: '02', title: 'Productie', text: 'Van oogsten tot drogen en verwerken beheren we de verschillende fasen van de rijstproductie.' },
      { number: '03', title: 'Opslag', text: 'Onze rijstproducten worden opgeslagen en klaargemaakt voor distributie.' },
      { number: '04', title: 'Distributie', text: 'We leveren onze rijstproducten aan onze klanten.' },
      { number: '05', title: 'Consumptie', text: 'Onze rijstproducten worden geconsumeerd door onze klanten.' },
    ],
  },
  firms: { title: 'Onze Bedrijven' },
  legacy: {
    kicker: '60+ jaar',
    title: 'Ons erfgoed',
    lead: 'Al meer dan 60 jaar produceren we rijst met liefde en zorg.',
    operation: 'Meer over operaties',
    quality: 'Discipline en toewijding zijn onze enige brandstof voor constante kwaliteit. Deze voortdurende inzet voor kwaliteit en verfijnde productie is het resultaat van 60 jaar ervaring en expertise. Wij zijn de vertrouwde rijstproducent van het Caribisch gebied.',
    ethic: 'Onze werkethiek spreekt voor zich. Een schoon en georganiseerd bedrijf is altijd onze prioriteit geweest. De bodem van Suriname en haar vruchtbaarheid is een zegen die we doorgeven aan onze trouwe consumenten.',
    about: 'Meer over ons',
    slogan: 'De Caribische rijstreus!',
    buildingAlt: 'Hoofdkantoor van Manglie',
    officeAlt: 'Receptie van Manglie',
  },
  contact: {
    title: 'Laten we contact maken',
    sub: 'We zijn er om te helpen',
    name: 'Naam',
    email: 'E-mail',
    interest: 'Interesse',
    general: 'Algemene aanvraag',
    message: 'Bericht',
    send: 'Verstuur aanvraag',
    invalid: 'Vul de verplichte velden in.',
    thanksLead: 'Dank u',
    thanks: 'Uw aanvraag is genoteerd voor dit bezoek.',
    companies: 'Manglie-bedrijven',
    form: 'Contactformulier',
    visit: 'Als u een rondleiding in ons bedrijf wilt, kunt u de administratie bellen en een afspraak maken. U kunt ons vertellen wanneer, met hoeveel personen en op welk tijdstip u ons wilt bezoeken. We doen ons best om u een onvergetelijke ervaring te geven in de rijstteelt en de productie.',
    firstName: 'Voornaam',
    lastName: 'Achternaam',
    sendShort: 'Verstuur',
    thanksLeadVisit: 'Dank u',
    thanksVisit: 'Uw bericht is genoteerd voor dit bezoek.',
    tel: 'Tel',
    fax: 'Fax',
    emailLabel: 'E-mail',
  },
  footer: {
    explore: 'Ontdek',
    products: 'Producten',
    company: 'Bedrijf',
    established: 'Opgericht',
    blurb: 'Rijst voor keukens in Nederland en daarbuiten.',
    enquiries: 'Aanvragen',
  },
  about: {
    heroTitle: 'Een nalatenschap in opkomst',
    history: 'Manglie NV werd in 1951 opgericht door de gerespecteerde dhr. Manglie. We hebben meer dan 60 jaar in de rijstindustrie geproduceerd. Ons bedrijf telt meer dan 150 medewerkers, waardoor wij dag en nacht blijven werken om betrouwbare producten te leveren. Ons doel is om de gezondste en meest voedzame rijst op onze markt te brengen.',
    legacyTitle: 'Een nalatenschap in opkomst',
    legacyLead: 'We hebben de verantwoordelijkheid genomen om u te helpen het leven in stand te houden. Elke medewerker is ingebed met het idee dat we een groter doel dienen. De huidige CEO, zoon van de oprichter, Imro R. Manglie, heeft altijd zijn perfectie getoond door de juiste communicatie van het runnen van een bedrijf met precisie en netheid.',
    legacyBody: 'Dit is de kracht die in gang is gezet door de heer Manglie en zijn personeelsbestand van meer dan 150 hardwerkende medewerkers. Elke medewerker heeft een reeks uitdagingen gezien tijdens de hele productieketen.',
    values: 'Iedereen wordt als gelijk behandeld en verdient een werkomgeving die een groter doel dient om ten allen tijde schoon, georganiseerd en hard te werken. Dit is de onsterfelijke passie van Mr. Imro Manglie. Hij handhaafde zijn ideologie sinds het allereerste begin van dit bedrijf dat nu een mijlpaal voor Suriname is geworden.',
    sluisTitle: 'De Sluis',
    sluis: 'De successen van Manglie waren grensoverschrijdend. Tijdens onze vestiging in Nederland kwamen we financiële beperkingen tegen. Om deze problemen aan te pakken, hebben we een gedegen marktonderzoek gedaan. We besloten onze doelstellingen uit te breiden naar de overslag en verwerking van voedingsproducten. De cacaosector was toevallig een strategische keuze, omdat onze rijstsilo’s ook cacaobonen konden opslaan. De Sluis werd geboren en fungeert nu als ons magazijn voor distribueren van rauwe cacaobonen en verpakte rijst.',
    missionTitle: 'Onze missie',
    factsTitle: 'INTERESSANTE FEITEN OVER ONS',
    buildingAlt: 'Bedrijfsgebouw van Manglie',
    statueAlt: 'Standbeeld van de oprichter, dhr. Manglie',
    ceoAlt: 'Imro R. Manglie',
    productionAlt: 'Rijstproductie bij Manglie',
    cocoaAlt: 'Cacaobonen',
    facts: [
      { id: 'rice', before: 'We produceren elke week ', figure: '600+', after: ' ton rijst', tone: 'blue' },
      { id: 'people', before: 'Wij bieden werkzekerheid aan ', figure: '150+', after: ' medewerkers', tone: 'yellow' },
      { id: 'countries', before: 'We exporteren rijst naar ', figure: '9+', after: ' landen wereldwijd', tone: 'blue' },
    ],
  },
  loader: { skip: 'Overslaan' },
}

const dictionaries = { en, nl }

const LanguageContext = createContext<{
  lang: Lang
  setLang: (lang: Lang) => void
  t: Copy
} | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      return localStorage.getItem('manglie-lang') === 'nl' ? 'nl' : 'en'
    } catch {
      return 'en'
    }
  })

  const setLang = (next: Lang) => {
    setLangState(next)
    try {
      localStorage.setItem('manglie-lang', next)
    } catch {
      /* keep the choice for this visit */
    }
  }

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = dictionaries[lang].metaTitle
  }, [lang])

  const value = useMemo(() => ({ lang, setLang, t: dictionaries[lang] }), [lang])
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useI18n() {
  const value = useContext(LanguageContext)
  if (!value) throw new Error('useI18n must be used within LanguageProvider')
  return value
}
