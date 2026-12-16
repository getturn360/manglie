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
    title: 'Super Rice',
    pack: '1 KG, 2 KG, 5 KG, 10 KG & 25 KG',
    text: 'This is the most delicious rice. It consists only of whole white grains.',
    image: '/product-1.avif',
    alt: 'Manglie Long Grain Super rice in its original yellow 25 kg pack',
  },
  {
    id: 'semi-super',
    title: 'Semi Super Rice',
    pack: '1 KG, 2 KG, 5 KG, 10 KG & 25 KG',
    text: 'The semi-super rice is the second best rice after the super-rice. The packaging contains whole and ¾ grains.',
    image: '/product-2.avif',
    alt: 'Manglie Semi Super rice in its original blue 25 kg pack',
  },
  {
    id: 'super-geel',
    title: 'Super Yellow Rice',
    pack: '25 KG',
    text: 'These whole grains of brownish yellow padie taste different from the normal white semi quality rice.',
    image: '/product-3.avif',
    alt: 'Manglie Super Geel Arroz Amarello rice in its original 25 kilo pack',
  },
  {
    id: 'breuk-iii',
    title: 'Broken Rice III',
    pack: '10 KG & 25 KG',
    text: 'The packaging of broken-rice III contains only half grains, which is still nourishing.',
    image: '/product-4.avif',
    alt: 'Manglie Breuk III rice in its original green 25 kg pack',
  },
  {
    id: 'breuk-i',
    title: 'Broken Rice I',
    pack: '10 KG & 25 KG',
    text: 'Broken rice I contains quarter grains and smaller. This specific rice is only useful for chickens, dogs, pigs and many more.',
    image: '/product-5.avif',
    alt: 'Manglie Breuk I rice in its original red 25 kg pack',
  },
  {
    id: 'slijpmeel',
    title: 'Rice Bran',
    pack: '30 KG',
    text: 'The result of polishing white rice brings out the best rice for your cows, ducks, pigs and many more cattle.',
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
