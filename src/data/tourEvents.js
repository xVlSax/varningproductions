const TOUR_DETAILS = {
  'hedonist-tour': {
    slug: 'hedonist-tour',
    title: 'HEDONIST',
    subtitle: 'WESTERN EUROPE & IBERIAN TOUR',
    date: 'APRIL - MAY 2027',
    alt: 'Hedonist band photo',
    image: '/images/events/upcoming/tours/hedonist/hedonist-tour-poster.webp',
    logo: '/images/events/upcoming/tours/hedonist/hedonist-logo.webp',
    intro:
      'Varning Productions is excited to bring Canadian old-school death metal band Hedonist to Europe.',
    paragraphs: ['Tour dates and cities are subject to confirmation. Flyers coming soon.'],
    routing: [
      { date: '15.04.2027', city: 'Paris, FRANCE' },
      { date: '16.04.2027', city: 'Lille, FRANCE' },
      {
        date: '18.04.2027',
        city: 'Roadburn Festival, NETHERLANDS',
        flyer: '/images/events/upcoming/tours/hedonist/events/hedonist-roadburn-show.webp',
      },
      { date: '20.04.2027', city: 'Strasbourg, FRANCE' },
      { date: '21.04.2027', city: 'TBA, FRANCE' },
      { date: '22.04.2027', city: 'Montpellier, FRANCE' },
      { date: '23.04.2027', city: 'Barcelona, CATALONIA' },
      { date: '24.04.2027', city: 'Zaragoza, SPAIN' },
      { date: '25.04.2027', city: 'Alicante, SPAIN' },
      { date: '27.04.2027', city: 'Murcia, SPAIN' },
      { date: '28.04.2027', city: 'Almeria, SPAIN' },
      { date: '29.04.2027', city: 'Granada, SPAIN' },
      { date: '30.04.2027', city: 'Malaga, SPAIN' },
      { date: '01.05.2027', city: 'Madrid, SPAIN' },
      {
        date: '02.05.2027',
        city: 'SWR Festival, Barroselas, PORTUGAL',
        flyer: '/images/events/upcoming/tours/hedonist/events/hedonist-swr-show.webp',
      },
      { date: '04.05.2027', city: 'Burgos, SPAIN' },
      { date: '05.05.2027', city: 'Bilbao, EUSKADI' },
    ],
    footnoteParts: [
      { type: 'text', text: 'Check more about ' },
      { type: 'band', label: 'Hedonist', slug: 'hedonist' },
    ],
  },
  'napalm-raid-tour': {
    slug: 'napalm-raid-tour',
    title: 'NAPALM RAID',
    subtitle: 'RELENTLESS CRUST ONSLAUGHT EUROPEAN TOUR',
    date: 'APRIL 2027',
    alt: 'Napalm Raid band photo',
    image: '/images/events/upcoming/tours/napalm-raid/napalmraid-tour-poster.webp',
    logo: '/images/events/upcoming/tours/napalm-raid/napalmraid-logo.webp',
    intro:
      'VARNING PRODUCTIONS is super excited to announce its next European tour in April 2027 with our homies NAPALM RAID from Canada.',
    paragraphs: [
      'They will embark on this tour with a new full length LP co-released by AGIPUNK (Europe) & DESOLATE recs (USA). Support your International D.Y.I punk scene!',
    ],
    routing: [
      { date: '01.04.2027', city: 'Hannover, Germany' },
      { date: '02.04.2027', city: 'Berlin, Germany' },
      {
        date: '03.04.2027',
        city: 'Prague, Czechia',
        flyer: '/images/events/upcoming/tours/napalm-raid/events/napalmraid-praha.webp',
      },
      {
        date: '04.04.2027',
        city: 'Brno, Czechia',
        flyer: '/images/events/upcoming/tours/napalm-raid/events/napalmraid-brno.webp',
      },
      { date: '06.04.2027', city: 'Krakow, Poland' },
      { date: '07.04.2027', city: 'Warsaw, Poland' },
      { date: '08.04.2027', city: 'Gdynia, Poland' },
      {
        date: '09.04.2027',
        city: 'Poznan, Poland',
        flyer: '/images/events/upcoming/tours/napalm-raid/events/napalmraid-poznan.webp',
      },
      { date: '10.04.2027', city: 'Wroclaw, Poland' },
      { date: '11.04.2027', city: 'Leipzig, Germany' },
    ],
    footnoteParts: [
      { type: 'text', text: 'Check more about ' },
      { type: 'band', label: 'Napalm Raid', slug: 'napalm-raid' },
    ],
  },
}

const toCard = (slug) => {
  const tour = TOUR_DETAILS[slug]

  if (!tour) {
    return null
  }

  return {
    slug: tour.slug,
    src: tour.image,
    logo: tour.logo,
    alt: tour.alt,
    title: tour.title,
    subtitle: tour.subtitle,
    date: tour.date,
  }
}

const TOUR_HERO_SLUGS = ['languid-tour']
const UPCOMING_TOUR_SLUGS = ['languid-tour', 'voltage-tour', 'napalm-raid-tour', 'hedonist-tour']

export const TOUR_HEROES = TOUR_HERO_SLUGS.map(toCard).filter(Boolean)
export const UPCOMING_TOURS = UPCOMING_TOUR_SLUGS.map(toCard).filter(Boolean)
export const tourSlugs = Object.keys(TOUR_DETAILS).sort()

export const getTourBySlug = (slug) => TOUR_DETAILS[slug]
