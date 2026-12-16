export const company = 'Rijstfabrieken Manglie NV'
export const established = 1950

export const logo = '/manglie-logo.avif'

export const media = {
  video: '/cinema/hero.mp4',
  still: '/cinema/field.jpg',
  grain: '/cinema/grain.jpg',
  shoot: '/cinema/shoot.jpg',
  aerial: '/hero/frame09.png',
  field: '/hero/frame01.jpg',
  path: '/hero/frame07.jpg',
  mist: '/hero/frame03.jpg',
}

export const heroFrameCount = 300

export const heroFrames = Array.from({ length: heroFrameCount }, (_, index) => {
  const number = String(index + 1).padStart(4, '0')
  return `/hero/frames/frame_${number}.webp`
})

export const heroFinal = '/hero/frame09.png'
export const heroProduct = '/hero/product.png'
export const heroProductVertical = '/hero/product-verrtical.webp'

export const nav = [
  ['About Manglie', 'story'],
  ['Products', 'products'],
  ['Why Manglie', 'why'],
  ['Contact', 'contact'],
] as const

export const about = {
  image: '/hero/product-verrtical.webp',
  width: 1252,
  height: 800,
  alt: 'Manglie Long Grain Super and Breuk III rice packs',
  lines: ['Different kinds', 'of rice.'],
} as const

export const products = [
  {
    id: 'long-grain-super',
    title: 'Long Grain Super',
    pack: 'Yellow pack · 25 kg',
    text: 'Premium long-grain rice selected for purity, texture and a consistent cook.',
    image: '/product-1.avif',
    alt: 'Manglie Long Grain Super rice in its original yellow 25 kg pack',
  },
  {
    id: 'semi-super',
    title: 'Semi Super',
    pack: 'Blue pack · 25 kg',
    text: 'Semi Super rice in the original blue 25 kg pack.',
    image: '/product-2.avif',
    alt: 'Manglie Semi Super rice in its original blue 25 kg pack',
  },
  {
    id: 'super-geel',
    title: 'Super Geel',
    pack: 'White pack · 25 kilo',
    text: 'Yellow rice, Super Geel — Arroz Amarello — in the 25 kilo pack.',
    image: '/product-3.avif',
    alt: 'Manglie Super Geel Arroz Amarello rice in its original 25 kilo pack',
  },
  {
    id: 'breuk-iii',
    title: 'Breuk III',
    pack: 'Green pack · 25 kg',
    text: 'A practical rice prepared for versatile cooking and everyday kitchens.',
    image: '/product-4.avif',
    alt: 'Manglie Breuk III rice in its original green 25 kg pack',
  },
  {
    id: 'breuk-i',
    title: 'Breuk I',
    pack: 'Red pack · 25 kg',
    text: 'Breuk I rice in the original red 25 kg pack.',
    image: '/product-5.avif',
    alt: 'Manglie Breuk I rice in its original red 25 kg pack',
  },
  {
    id: 'slijpmeel',
    title: 'Slijpmeel',
    pack: 'Green pack · 30 kg',
    text: 'Slijpmeel in the original 30 kg pack, for farmers feeding their cattle.',
    image: '/product-6.avif',
    alt: 'Manglie Slijpmeel in its original 30 kg pack',
  },
] as const

export const operations = [
  {
    id: 'beginning',
    number: '01',
    title: 'The Beginning',
    text: 'The journey starts in the field, where the rice is grown before it moves on to be prepared.',
    image: '/operations/field.webp',
    width: 1536,
    height: 1024,
    alt: 'Rice plants ripening in a field at sunrise',
  },
  {
    id: 'processing',
    number: '02',
    title: 'Processing',
    text: 'After the harvest, the grain goes through processing — the working stage between the field and the finished selection.',
    image: '/operations/processing.webp',
    width: 1600,
    height: 1600,
    alt: 'Processing machines arranged along a mill aisle',
  },
  {
    id: 'grading',
    number: '03',
    title: 'Cleaning & Grading',
    text: 'Cleaning and grading sort the grain, so each selection can be set apart before it is packed.',
    image: '/operations/grading.webp',
    width: 1536,
    height: 1024,
    alt: 'Two people reviewing rice samples in a Manglie facility',
  },
  {
    id: 'packaging',
    number: '04',
    title: 'Packaging',
    text: 'Packaging places the rice into its pack, ready to leave the line.',
    image: '/operations/packaging.webp',
    width: 1402,
    height: 935,
    alt: 'Manglie packs moving along a packaging line',
  },
  {
    id: 'distribution',
    number: '05',
    title: 'Distribution',
    text: 'Distribution carries the packed rice onward, from the works toward the kitchens that use it.',
    image: '/operations/distribution.webp',
    width: 1526,
    height: 859,
    alt: 'Packed Manglie rice being loaded for distribution',
  },
] as const
