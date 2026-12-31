import { company, evFaq, evServices, services } from './content.js'

export const pages = ['/', '/ev-corner/']

export const isEvPage = (path) => path.replace(/\/+$/, '') === '/ev-corner'

export const headFor = (path) =>
  isEvPage(path)
    ? {
        title: 'EV Corner | EV Charger Installation in Addis Ababa, Ethiopia',
        description:
          'EV Corner by Ardi Energy Solutions: load assessment, EV charger installation, panel upgrades and maintenance in Addis Ababa. Call +251 92 323 9898.',
      }
    : {
        title: 'Ardi Energy Solutions | Electromechanical Contractor, Addis Ababa',
        description:
          'አርዲ ኢነርጂ ሶልዩሽንስ. MV and LV distribution, substations, distribution panels, power factor correction, transformer oil, SF6 gas and EV charging in Ethiopia.',
      }

const offer = (name) => ({
  '@type': 'Offer',
  itemOffered: { '@type': 'Service', name },
})

export const jsonLdFor = (path, site) => {
  const org = {
    '@type': 'Electrician',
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
    makesOffer: services.map((s) => offer(s.title)),
  }
  const graph = [org]

  if (isEvPage(path)) {
    graph.push(
      {
        '@type': 'Service',
        name: 'EV Corner',
        serviceType: 'Electric vehicle charger installation',
        provider: { '@id': org['@id'] },
        areaServed: org.areaServed,
        ...(site && { url: `${site}/ev-corner/` }),
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'EV Corner services',
          itemListElement: evServices.map((s) => offer(s.title)),
        },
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
