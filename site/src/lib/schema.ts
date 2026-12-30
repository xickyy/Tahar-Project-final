import { business } from '../data/business';
import { areas } from '../data/areas';

const id = `${business.url}/#business`;

export const localBusinessSchema = (imageUrl: string) => ({
  '@context': 'https://schema.org',
  '@type': 'HomeAndConstructionBusiness',
  '@id': id,
  name: business.name,
  url: `${business.url}/`,
  telephone: business.phoneE164,
  image: imageUrl,
  description:
    'Family-owned garage door repair and installation in Palmdale, Lancaster and the Antelope Valley. Springs, openers, off-track doors, new doors, commercial doors and gates.',
  foundingDate: String(business.founded),
  founder: { '@type': 'Person', name: business.owner },
  priceRange: '$$',
  address: {
    '@type': 'PostalAddress',
    streetAddress: business.address.street,
    addressLocality: business.address.city,
    addressRegion: business.address.region,
    postalCode: business.address.postalCode,
    addressCountry: business.address.country,
  },
  geo: { '@type': 'GeoCoordinates', latitude: business.geo.lat, longitude: business.geo.lng },
  hasMap: business.google.mapsUrl,
  openingHoursSpecification: business.hours
    .filter((h) => h.schemaDays.length)
    .map((h) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.schemaDays, opens: h.opens, closes: h.closes })),
  areaServed: areas.filter((a) => a.zips).map((a) => ({ '@type': 'City', name: `${a.name}, CA` })),
  sameAs: [business.google.mapsUrl, business.social.facebook, business.social.instagram, business.social.yelp],
});

export const breadcrumbSchema = (crumbs: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: `${business.url}${c.path}` })),
});

export const faqSchema = (faqs: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

export const serviceSchema = (name: string, description: string, path: string, areaName?: string) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name,
  description,
  url: `${business.url}${path}`,
  serviceType: name,
  provider: { '@id': id },
  areaServed: areaName ? { '@type': 'City', name: `${areaName}, CA` } : { '@type': 'Place', name: 'Antelope Valley, CA' },
});
