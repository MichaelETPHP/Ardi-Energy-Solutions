import { company, evFaq, evServices, services } from './content.js'

// Used when VITE_SITE_URL is not set. Change it when the company has its own domain.
export const defaultSite = 'https://ardi-energy-solutions.vercel.app'

export const pages = ['/', '/ev-corner/']

export const isEvPage = (path) => path.replace(/\/+$/, '') === '/ev-corner'

export const headFor = (path) =>
  isEvPage(path)
    ? {
        title: 'EV Corner | EV Charger Installation in Addis Ababa, Ethiopia',
        description:
          'EV Corner by Ardi Energy Solutions: load assessment, EV charger installation, panel upgrades and maintenance in Addis Ababa. Call +251 92 323 9898.',
        image: { path: '/og-ev-corner.jpg', width: 600, height: 315, alt: 'Electric car connected to a charging station' },
      }
    : {
        title: 'Ardi Energy Solutions | Electrical Contractor & EV Corner, Addis Ababa',
        description:
          'Ardi Energy Solutions (አርዲ ኢነርጂ ሶልዩሽንስ), Addis Ababa: MV and LV lines, substations, panel boards, power factor correction and EV Corner charger installation.',
        image: { path: '/og-image.jpg', width: 1200, height: 630, alt: 'Ardi Energy Solutions logo' },
      }

const offer = (name) => ({
  '@type': 'Offer',
  itemOffered: { '@type': 'Service', name },
})

export const jsonLdFor = (path, site) => {
  const org = {
    '@type': ['LocalBusiness', 'Electrician'],
    '@id': `${site}/#company`,
    name: company.name,
    alternateName: [company.nameAm, 'Ardi Energy'],
    ...(site && { url: `${site}/` }),
    logo: `${site}/icon-512.png`,
    image: `${site}/og-image.jpg`,
    email: company.email,
    telephone: ['+251118102143', '+251923239898'],
    address: {
      '@type': 'PostalAddress',
      streetAddress:
        'MEZID Plaza, 3rd floor, Office 300, behind the School of Commerce, Mexico',
      addressLocality: 'Addis Ababa',
      addressCountry: 'ET',
    },
    openingHours: 'Mo-Fr 08:00-18:00',
    areaServed: { '@type': 'Country', name: 'Ethiopia' },
    founder: { '@type': 'Person', name: 'Fiseha Menbere' },
    sameAs: [company.telegram],
    brand: { '@type': 'Brand', name: 'EV Corner' },
    makesOffer: services.map((s) => offer(s.title)),
  }
  const graph = [
    org,
    {
      '@type': 'WebSite',
      '@id': `${site}/#website`,
      name: company.name,
      alternateName: [company.nameAm, 'Ardi Energy'],
      ...(site && { url: `${site}/` }),
      inLanguage: 'en',
      publisher: { '@id': org['@id'] },
    },
  ]

  if (isEvPage(path)) {
    graph.push(
      {
        '@type': 'Service',
        name: 'EV Corner',
        serviceType: 'Electric vehicle charger installation',
        provider: { '@id': org['@id'] },
        areaServed: org.areaServed,
        ...(site && { url: `${site}/ev-corner/` }),
        image: `${site}/og-ev-corner.jpg`,
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'EV Corner services',
          itemListElement: evServices.map((s) => offer(s.title)),
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${site}/` },
          { '@type': 'ListItem', position: 2, name: 'EV Corner', item: `${site}/ev-corner/` },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: evFaq.map(({ q, a }) => ({
          '@type': 'Question',
          name: q,
          acceptedAnswer: { '@type': 'Answer', text: a },
        })),
      }
    )
  }
  return { '@context': 'https://schema.org', '@graph': graph }
}
