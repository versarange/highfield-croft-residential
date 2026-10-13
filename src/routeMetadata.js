export const siteUrl = 'https://highfield-croft-residential.vercel.app';

export const demonstration =
  'Demonstration Project — Concept created by VersaRange Digital';

export const routeMetadata = {
  '/': {
    title: 'Highfield & Croft Residential | Guildford & Surrey',
    description:
      'Highfield & Croft Residential: a fictional property concept for Guildford and Surrey. Demonstration Project — Concept created by VersaRange Digital.',
  },
  '/buy': {
    title: 'Properties to Buy in Guildford & Surrey | Highfield & Croft',
    description:
      'Browse fictional demonstration properties to buy in Guildford, Godalming and Cranleigh. Demonstration Project — Concept created by VersaRange Digital.',
  },
  '/sell': {
    title: 'Selling Property in Guildford & Surrey | Highfield & Croft',
    description:
      'Explore a fictional demonstration of presenting and selling property in Guildford and Surrey, without real agency services or claims.',
  },
  '/let': {
    title: 'Homes to Let in Guildford & Surrey | Highfield & Croft',
    description:
      'Explore a fictional letting journey for Guildford and Surrey. This demonstration includes no real rental listings or agency services.',
  },
  '/letting-services': {
    title: 'Letting Services Demonstration | Highfield & Croft',
    description:
      'See how letting information could be presented in a fictional Guildford and Surrey property concept. No real tenancy or service is offered.',
  },
  '/areas': {
    title: 'Guildford & Surrey Area Guides | Highfield & Croft',
    description:
      'Explore fictional local guides for Guildford, Godalming, Cranleigh and Surrey. Demonstration Project — Concept created by VersaRange Digital.',
  },
  '/guildford': {
    title: 'Guildford Area Guide | Highfield & Croft Residential',
    description:
      'A fictional Guildford area guide created for the Highfield & Croft Residential demonstration website by VersaRange Digital.',
  },
  '/surrey-area-guide': {
    title: 'Surrey Area Guide | Highfield & Croft Residential',
    description:
      'A fictional introduction to Surrey and its local property locations within the Highfield & Croft Residential demonstration concept.',
  },
  '/godalming': {
    title: 'Godalming Area Guide | Highfield & Croft Residential',
    description:
      'A fictional Godalming area guide connected to a demonstration property location on the Highfield & Croft Residential website.',
  },
  '/cranleigh': {
    title: 'Cranleigh Area Guide | Highfield & Croft Residential',
    description:
      'A fictional Cranleigh area guide connected to a demonstration property location on the Highfield & Croft Residential website.',
  },
  '/about': {
    title: 'About Highfield & Croft Residential | Guildford & Surrey',
    description:
      'Learn about Highfield & Croft Residential, a fictional estate-agent concept for Guildford and Surrey. Demonstration Project — Concept created by VersaRange Digital.',
  },
  '/journal': {
    title: 'Property Journal for Guildford & Surrey | Highfield & Croft',
    description:
      'Read fictional property guides, local guides and market-insight demonstrations for Guildford, Surrey and the next move.',
  },
  '/property-guides': {
    title: 'Property Guides for Your Next Move | Highfield & Croft',
    description:
      'Explore fictional property guides about presenting a home and planning a move, created for the Highfield & Croft demonstration website.',
  },
  '/local-guides': {
    title: 'Local Guides for Guildford & Surrey | Highfield & Croft',
    description:
      'Explore fictional local-guide content for Guildford, Godalming, Cranleigh and Surrey within the Highfield & Croft Residential concept.',
  },
  '/market-insights': {
    title: 'Property Market Insights Demonstration | Highfield & Croft',
    description:
      'Explore a fictional market-insights content example for a Guildford and Surrey property website. No real market data or forecasts are provided.',
  },
  '/contact': {
    title: 'Contact Highfield & Croft Residential | Demonstration',
    description:
      'Use the fictional contact form to explore an enquiry journey. It is processed locally in your browser and does not send a real enquiry.',
  },
  '/valuation': {
    title: 'Request a Valuation | Highfield & Croft Demonstration',
    description:
      'Explore a fictional valuation enquiry form for a Guildford and Surrey property concept. It does not provide a real valuation or send an enquiry.',
  },
  '/privacy': {
    title: 'Privacy | Highfield & Croft Residential Demonstration',
    description:
      'Read the demonstration privacy information for a fictional property website that does not send form submissions or operate a customer database.',
  },
  '/cookies': {
    title: 'Cookies | Highfield & Croft Residential Demonstration',
    description:
      'Read the cookie information for this fictional demonstration website, which does not use analytics or advertising cookies.',
  },
  '/terms': {
    title: 'Terms | Highfield & Croft Residential Demonstration',
    description:
      'Read the terms for this fictional website concept. It is a Demonstration Project — Concept created by VersaRange Digital and offers no real agency services.',
  },
  '/property-search': {
    title: 'Property Search in Guildford & Surrey | Highfield & Croft',
    description:
      'Search fictional demonstration properties in Guildford, Godalming and Cranleigh by location, price and bedrooms.',
  },
  '/property/old-vicarage-lane': {
    title: 'The Old Vicarage Lane, Guildford | Highfield & Croft Residential',
    description:
      'The Old Vicarage Lane in Guildford: a fictional 5-bedroom, 3-bathroom demonstration property priced at £1,450,000. Demonstration Project — Concept created by VersaRange Digital.',
  },
  '/property/chapel-row': {
    title: 'Chapel Row, Godalming | Highfield & Croft Residential',
    description:
      'Chapel Row in Godalming: a fictional 4-bedroom, 2-bathroom demonstration property priced at £925,000. Demonstration Project — Concept created by VersaRange Digital.',
  },
  '/property/hartfield-cottage': {
    title: 'Hartfield Cottage, Cranleigh | Highfield & Croft Residential',
    description:
      'Hartfield Cottage in Cranleigh: a fictional 3-bedroom, 2-bathroom demonstration property priced at £695,000. Demonstration Project — Concept created by VersaRange Digital.',
  },
};

export const notFoundMetadata = {
  title: 'Page Not Found | Highfield & Croft Residential',
  description:
    'The requested page could not be found on this fictional Highfield & Croft Residential demonstration website.',
};

export function getRouteMetadata(path) {
  return routeMetadata[path] || notFoundMetadata;
}
