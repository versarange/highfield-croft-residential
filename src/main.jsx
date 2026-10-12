import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const demonstration =
  'Demonstration Project — Concept created by VersaRange Digital';
const siteUrl = 'https://highfield-croft-residential-ueh1uxt0k.vercel.app';

const images = {
  hero: '/assets/property-imagery/hero-surrey.webp',
  vicarage:
    '/assets/property-imagery/vicarage-guildford.webp',
  chapel:
    '/assets/property-imagery/chapel-godalming.webp',
  cottage:
    '/assets/property-imagery/cottage-cranleigh.webp',
  interior:
    '/assets/property-imagery/surrey-interior.webp',
  garden:
    '/assets/property-imagery/surrey-garden.webp',
  street:
    '/assets/property-imagery/surrey-street.webp',
};

const properties = [
  {
    id: 'old-vicarage-lane',
    name: 'The Old Vicarage Lane',
    area: 'Guildford',
    price: 1450000,
    beds: 5,
    baths: 3,
    img: images.vicarage,
  },
  {
    id: 'chapel-row',
    name: 'Chapel Row',
    area: 'Godalming',
    price: 925000,
    beds: 4,
    baths: 2,
    img: images.chapel,
  },
  {
    id: 'hartfield-cottage',
    name: 'Hartfield Cottage',
    area: 'Cranleigh',
    price: 695000,
    beds: 3,
    baths: 2,
    img: images.cottage,
  },
];

const journal = [
  {
    category: 'Property Guides',
    title: 'Preparing a home for its next chapter',
    text: 'A calm, practical guide to presenting a property for sale or letting.',
    img: images.interior,
    alt: 'Illustrative interior of a fictional Surrey home',
    href: '/property-guides',
  },
  {
    category: 'Local Guides',
    title: 'A considered weekend in Guildford',
    text: 'A fictional editorial guide to places around Guildford.',
    img: images.street,
    alt: 'Illustrative fictional street scene in Surrey',
    href: '/local-guides',
  },
  {
    category: 'Market Insights',
    title: 'Understanding your next move',
    text: 'A demonstration of how property editorial content can be structured.',
    img: images.garden,
    alt: 'Illustrative garden for a fictional Surrey property',
    href: '/market-insights',
  },
];

const pageCopy = {
  '/buy': {
    title: 'Buy',
    metaTitle: 'Properties to Buy in Guildford & Surrey | Highfield & Croft',
    metaDescription:
      'Browse fictional demonstration properties to buy in Guildford, Godalming and Cranleigh. Demonstration Project — Concept created by VersaRange Digital.',
    heading: 'Find a home that feels right for the next chapter.',
    intro:
      'This page presents three fictional properties in Guildford, Godalming and Cranleigh, with example prices, bedrooms and bathrooms.',
  },
  '/sell': {
    title: 'Sell',
    metaTitle: 'Selling Property in Guildford & Surrey | Highfield & Croft',
    metaDescription:
      'Explore a fictional demonstration of presenting and selling property in Guildford and Surrey, without real agency services or claims.',
    heading: 'A thoughtful approach to presenting your property.',
    intro:
      'This page demonstrates how a property-selling journey could be presented in Guildford and Surrey. It is not a real agency service.',
  },
  '/let': {
    title: 'Let',
    metaTitle: 'Homes to Let in Guildford & Surrey | Highfield & Croft',
    metaDescription:
      'Explore a fictional letting journey for Guildford and Surrey. This demonstration includes no real rental listings or agency services.',
    heading: 'A considered letting journey.',
    intro:
      'This page demonstrates a fictional letting journey for Guildford and Surrey. It contains no real rental listings or agency services.',
  },
  '/letting-services': {
    title: 'Letting Services',
    metaTitle: 'Letting Services Demonstration | Highfield & Croft',
    metaDescription:
      'See how letting information could be presented in a fictional Guildford and Surrey property concept. No real tenancy or service is offered.',
    heading: 'Letting, clearly considered.',
    intro:
      'This page shows how letting information could be structured for Guildford and Surrey. No real tenancy or letting service is offered.',
  },
  '/areas': {
    title: 'Guildford & Surrey',
    metaTitle: 'Guildford & Surrey Area Guides | Highfield & Croft',
    metaDescription:
      'Explore fictional local guides for Guildford, Godalming, Cranleigh and Surrey. Demonstration Project — Concept created by VersaRange Digital.',
    heading: 'A local perspective, thoughtfully presented.',
    intro:
      'This page links to fictional area guides for Guildford, Godalming, Cranleigh and Surrey, connected to the demonstration properties.',
  },
  '/guildford': {
    title: 'Guildford',
    metaTitle: 'Guildford Area Guide | Highfield & Croft Residential',
    metaDescription:
      'A fictional Guildford area guide created for the Highfield & Croft Residential demonstration website by VersaRange Digital.',
    heading: 'A demonstration guide to Guildford.',
    intro:
      'This fictional page demonstrates how a Guildford local area guide could be presented.',
  },
  '/surrey-area-guide': {
    title: 'Surrey Area Guide',
    metaTitle: 'Surrey Area Guide | Highfield & Croft Residential',
    metaDescription:
      'A fictional introduction to Surrey and its local property locations within the Highfield & Croft Residential demonstration concept.',
    heading: 'A considered introduction to Surrey.',
    intro:
      'This fictional page introduces the Surrey locations represented in the Highfield & Croft Residential concept.',
  },
  '/godalming': {
    title: 'Godalming',
    metaTitle: 'Godalming Area Guide | Highfield & Croft Residential',
    metaDescription:
      'A fictional Godalming area guide connected to a demonstration property location on the Highfield & Croft Residential website.',
    heading: 'A demonstration guide to Godalming.',
    intro:
      'This fictional page demonstrates how a Godalming local area guide could be presented.',
  },
  '/cranleigh': {
    title: 'Cranleigh',
    metaTitle: 'Cranleigh Area Guide | Highfield & Croft Residential',
    metaDescription:
      'A fictional Cranleigh area guide connected to a demonstration property location on the Highfield & Croft Residential website.',
    heading: 'A demonstration guide to Cranleigh.',
    intro:
      'This fictional page demonstrates how a Cranleigh local area guide could be presented.',
  },
  '/about': {
    title: 'About Highfield & Croft',
    metaTitle: 'About Highfield & Croft Residential | Guildford & Surrey',
    metaDescription:
      'Learn about Highfield & Croft Residential, a fictional estate-agent concept for Guildford and Surrey. Demonstration Project — Concept created by VersaRange Digital.',
    heading: 'Property, thoughtfully represented.',
    intro:
      'Highfield & Croft Residential is a fictional estate-agent concept created to demonstrate a digital experience.',
  },
  '/journal': {
    title: 'The Journal',
    metaTitle: 'Property Journal for Guildford & Surrey | Highfield & Croft',
    metaDescription:
      'Read fictional property guides, local guides and market-insight demonstrations for Guildford, Surrey and the next move.',
    heading: 'Useful perspective, thoughtfully written.',
    intro:
      'Demonstration editorial content across property guides, local guides and market insights.',
  },
  '/property-guides': {
    title: 'Property Guides',
    metaTitle: 'Property Guides for Your Next Move | Highfield & Croft',
    metaDescription:
      'Explore fictional property guides about presenting a home and planning a move, created for the Highfield & Croft demonstration website.',
    heading: 'A little clarity for your next move.',
    intro:
      'Fictional demonstration articles about presenting a home and planning a move.',
  },
  '/local-guides': {
    title: 'Local Guides',
    metaTitle: 'Local Guides for Guildford & Surrey | Highfield & Croft',
    metaDescription:
      'Explore fictional local-guide content for Guildford, Godalming, Cranleigh and Surrey within the Highfield & Croft Residential concept.',
    heading: 'A sense of place, thoughtfully explored.',
    intro:
      'Fictional editorial examples connected to the locations named in this demonstration.',
  },
  '/market-insights': {
    title: 'Market Insights',
    metaTitle: 'Property Market Insights Demonstration | Highfield & Croft',
    metaDescription:
      'Explore a fictional market-insights content example for a Guildford and Surrey property website. No real market data or forecasts are provided.',
    heading: 'A clear view of the questions that matter.',
    intro:
      'A demonstration editorial category. No real market data, forecasts or performance claims are presented.',
  },
  '/contact': {
    title: 'Contact',
    metaTitle: 'Contact Highfield & Croft Residential | Demonstration',
    metaDescription:
      'Use the fictional contact form to explore an enquiry journey. It is processed locally in your browser and does not send a real enquiry.',
    heading: 'Let’s start a conversation.',
    intro:
      'This demonstration enquiry is processed locally in your browser. No agency receives a submission.',
  },
  '/valuation': {
    title: 'Request a Valuation',
    metaTitle: 'Request a Valuation | Highfield & Croft Demonstration',
    metaDescription:
      'Explore a fictional valuation enquiry form for a Guildford and Surrey property concept. It does not provide a real valuation or send an enquiry.',
    heading: 'Considering your next move?',
    intro:
      'Use this demonstration form to explore a valuation enquiry journey. It does not provide a real valuation.',
  },
  '/privacy': {
    title: 'Privacy',
    metaTitle: 'Privacy | Highfield & Croft Residential Demonstration',
    metaDescription:
      'Read the demonstration privacy information for a fictional property website that does not send form submissions or operate a customer database.',
    heading: 'A demonstration privacy page.',
    intro:
      'This fictional concept does not send form submissions to an agency or operate a customer database.',
  },
  '/cookies': {
    title: 'Cookies',
    metaTitle: 'Cookies | Highfield & Croft Residential Demonstration',
    metaDescription:
      'Read the cookie information for this fictional demonstration website, which does not use analytics or advertising cookies.',
    heading: 'A demonstration cookies page.',
    intro:
      'This demonstration site does not use analytics or advertising cookies.',
  },
  '/terms': {
    title: 'Terms',
    metaTitle: 'Terms | Highfield & Croft Residential Demonstration',
    metaDescription:
      'Read the terms for this fictional website concept. It is a Demonstration Project — Concept created by VersaRange Digital and offers no real agency services.',
    heading: 'Demonstration terms.',
    intro:
      'This fictional website is a concept created by VersaRange Digital. It does not offer real properties or agency services.',
  },
};

function readLocation() {
  const hash = window.location.hash;
  const legacyRoute = hash.startsWith('#/') ? hash.slice(1) : '';
  const value =
    legacyRoute ||
    `${window.location.pathname}${window.location.search}`;
  const separator = value.indexOf('?');
  const path = separator === -1 ? value : value.slice(0, separator);
  const query = separator === -1 ? '' : value.slice(separator + 1);
  return {
    path: path && path !== '/index.html' ? path : '/',
    params: new URLSearchParams(query),
  };
}

function navigate(destination) {
  window.history.pushState({}, '', destination);
  window.dispatchEvent(new PopStateEvent('popstate'));
}

const socialPlatforms = ['x', 'instagram', 'facebook', 'linkedin'];
const socialLabels = {
  x: 'X',
  instagram: 'Instagram',
  facebook: 'Facebook',
  linkedin: 'LinkedIn',
};

function SocialIcon({ platform, className }) {
  const label = socialLabels[platform];
  return (
    <span
      className={`social-icon social-icon-${platform} ${className}`}
      role="img"
      aria-label={`${label} — demonstration only`}
      title={`${label} — demonstration only`}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        {platform === 'x' ? (
          <path d="M5 4h3.5l4.05 5.3L17.2 4H19l-5.65 6.3L19.5 20H16l-4.35-5.75L6.8 20H5l5.85-6.75L5 4Z" />
        ) : platform === 'instagram' ? (
          <>
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="1" className="social-dot" />
          </>
        ) : platform === 'facebook' ? (
          <path d="M13.5 21v-8h2.75l.4-3h-3.15V8.08c0-.87.24-1.46 1.5-1.46h1.8V3.94c-.31-.04-1.38-.14-2.63-.14-2.6 0-4.38 1.59-4.38 4.5V10H7v3h2.79v8h3.71Z" />
        ) : (
          <path d="M5.2 8.6H2.1V21h3.1V8.6ZM3.65 3A1.8 1.8 0 1 0 3.65 6.6 1.8 1.8 0 0 0 3.65 3ZM21.9 13.9c0-3.74-1.99-5.48-4.64-5.48-2.14 0-3.1 1.18-3.63 2.01V8.6h-3.1V21h3.1v-6.14c0-1.62.3-3.19 2.32-3.19 1.99 0 2.02 1.86 2.02 3.3V21h3.1l-.01-7.1Z" />
        )}
      </svg>
    </span>
  );
}

function App() {
  const [location, setLocation] = useState(readLocation);

  useEffect(() => {
    if (window.location.hash.startsWith('#/')) {
      const legacyLocation = readLocation();
      const query = legacyLocation.params.toString();
      const destination = `${legacyLocation.path}${query ? `?${query}` : ''}`;
      window.history.replaceState({}, '', destination);
    }

    const updateLocation = () => {
      setLocation(readLocation());
      window.scrollTo({ top: 0, behavior: 'instant' });
    };

    const handleDocumentClick = (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const anchor = event.target.closest?.('a');
      const href = anchor?.getAttribute('href');
      if (
        !anchor ||
        !href ||
        href.startsWith('#') ||
        anchor.target === '_blank' ||
        anchor.hasAttribute('download')
      ) {
        return;
      }

      const url = new URL(href, window.location.href);
      if (url.origin !== window.location.origin) {
        return;
      }

      event.preventDefault();
      navigate(`${url.pathname}${url.search}`);
    };

    window.addEventListener('popstate', updateLocation);
    document.addEventListener('click', handleDocumentClick);
    return () => {
      window.removeEventListener('popstate', updateLocation);
      document.removeEventListener('click', handleDocumentClick);
    };
  }, []);

  useEffect(() => {
    const property = location.path.startsWith('/property/')
      ? properties.find((item) => item.id === location.path.split('/')[2])
      : null;
    const homeTitle = 'Highfield & Croft Residential | Guildford & Surrey';
    const homeDescription =
      'Highfield & Croft Residential: a fictional property concept for Guildford and Surrey. Demonstration Project — Concept created by VersaRange Digital.';
    const propertyTitle = property
      ? `${property.name}, ${property.area} | Highfield & Croft Residential`
      : '';
    const propertyDescription = property
      ? `${property.name} in ${property.area}: a fictional ${property.beds}-bedroom, ${property.baths}-bathroom demonstration property priced at ${formatPrice(property.price)}. Demonstration Project — Concept created by VersaRange Digital.`
      : '';
    const metadata =
      location.path === '/'
        ? { title: homeTitle, description: homeDescription }
        : location.path === '/property-search'
          ? {
              title: 'Property Search in Guildford & Surrey | Highfield & Croft',
              description:
                'Search fictional demonstration properties in Guildford, Godalming and Cranleigh by location, price and bedrooms.',
            }
          : property
            ? { title: propertyTitle, description: propertyDescription }
            : pageCopy[location.path]
              ? {
                  title: pageCopy[location.path].metaTitle,
                  description: pageCopy[location.path].metaDescription,
                }
              : {
                  title: 'Page Not Found | Highfield & Croft Residential',
                  description:
                    'The requested page could not be found on this fictional Highfield & Croft Residential demonstration website.',
                };
    const { title, description } = metadata;
    const canonicalUrl = new URL(location.path, siteUrl).toString();
    document.title = title;
    const descriptionMeta = document.querySelector('meta[name="description"]');
    if (descriptionMeta) {
      descriptionMeta.content = description;
    }
    const socialTitleMeta = document.querySelector('meta[property="og:title"]');
    if (socialTitleMeta) {
      socialTitleMeta.content = title;
    }
    const socialDescriptionMeta = document.querySelector('meta[property="og:description"]');
    if (socialDescriptionMeta) {
      socialDescriptionMeta.content = description;
    }
    const socialUrlMeta = document.querySelector('meta[property="og:url"]');
    if (socialUrlMeta) {
      socialUrlMeta.content = canonicalUrl;
    }
    const canonicalMeta = document.querySelector('link[rel="canonical"]');
    if (canonicalMeta) {
      canonicalMeta.href = canonicalUrl;
    }
    const twitterTitleMeta = document.querySelector('meta[name="twitter:title"]');
    if (twitterTitleMeta) {
      twitterTitleMeta.content = title;
    }
    const twitterDescriptionMeta = document.querySelector('meta[name="twitter:description"]');
    if (twitterDescriptionMeta) {
      twitterDescriptionMeta.content = description;
    }
  }, [location.path]);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Header />
      <aside className="social-rail" aria-label="Social media, demonstration only">
        {socialPlatforms.map((platform) => (
          <SocialIcon key={platform} platform={platform} className="social-rail-icon" />
        ))}
      </aside>
      <main id="main-content">
        {location.path === '/' ? (
          <Home />
        ) : location.path === '/property-search' ? (
          <PropertySearch params={location.params} />
        ) : location.path.startsWith('/property/') ? (
          <PropertyDetail id={location.path.split('/')[2]} />
        ) : (
          <ContentPage path={location.path} />
        )}
      </main>
      <Footer />
    </>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="utility-bar" aria-label="Social media, demonstration only">
        <div className="utility-social">
          {socialPlatforms.map((platform) => (
            <SocialIcon key={platform} platform={platform} className="utility-social-icon" />
          ))}
        </div>
      </div>
      <div className="site-header-main">
        <a className="brand" href="/" onClick={closeMenu} aria-label="Highfield & Croft Residential home">
          <span>HIGHFIELD &amp; CROFT</span>
          <small>RESIDENTIAL</small>
        </a>
        <button
          className="menu-btn"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
        <nav
          id="primary-navigation"
          className={menuOpen ? 'nav open' : 'nav'}
          aria-label="Main navigation"
        >
          <a href="/buy" onClick={closeMenu}>Buy</a>
          <a href="/sell" onClick={closeMenu}>Sell</a>
          <a href="/let" onClick={closeMenu}>Let</a>
          <a href="/areas" onClick={closeMenu}>Areas</a>
          <a href="/journal" onClick={closeMenu}>Journal</a>
          <a href="/about" onClick={closeMenu}>About</a>
          <a className="nav-cta" href="/valuation" onClick={closeMenu}>
            Request a Valuation
          </a>
        </nav>
      </div>
    </header>
  );
}

function DemoBar() {
  return <div className="demo-bar">{demonstration}</div>;
}

function Home() {
  return (
    <>
      <DemoBar />
      <Hero />
      <SearchPanel />
      <section className="section" aria-labelledby="featured-heading">
        <SectionIntro
          eyebrow="Selected homes"
          title="Properties, presented with clarity."
          action="View all properties"
          href="/buy"
          headingId="featured-heading"
        />
        <div className="property-grid">
          {properties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </section>
      <Why />
      <section className="editorial-panels" aria-label="Ways we can help">
        <EditorialCard
          title="Buy"
          text="Find a home that feels right for the next chapter."
          img={images.interior}
          alt="Illustrative interior of a fictional Surrey home"
          href="/buy"
        />
        <EditorialCard
          title="Sell"
          text="A thoughtful approach to presenting your property."
          img={images.garden}
          alt="Illustrative garden for a fictional Surrey property"
          href="/sell"
        />
        <EditorialCard
          title="Let"
          text="Considered letting support, from first conversation onwards."
          img={images.street}
          alt="Illustrative fictional street scene in Surrey"
          href="/let"
        />
      </section>
      <Areas />
      <Valuation />
      <JournalSection />
      <FinalCTA />
    </>
  );
}

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero-media">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster={images.hero}
          aria-hidden="true"
          tabIndex={-1}
        >
          <source src="/assets/hero.mp4" type="video/mp4" />
        </video>
        <div
          className="hero-fallback"
          style={{ backgroundImage: `url("${images.hero}")` }}
          aria-hidden="true"
        />
      </div>
      <div className="hero-overlay" />
      <div className="hero-content">
        <p className="eyebrow">Guildford &amp; Surrey</p>
        <h1 id="hero-heading">
          Property,
          <br />
          <em>thoughtfully</em> represented.
        </h1>
        <p>
          This fictional demonstration presents example homes in Guildford,
          Godalming and Cranleigh.
        </p>
        <div className="actions">
          <a className="btn light" href="/buy">Explore Properties</a>
          <a className="text-link light-text" href="/valuation">
            Request a Valuation <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
      <div className="hero-scroll" aria-hidden="true">
        Scroll to explore <span>↓</span>
      </div>
    </section>
  );
}

function SearchPanel({ initialParams, includeMinimum = true }) {
  const [mode, setMode] = useState(initialParams?.get('mode') || 'Buy');
  const [location, setLocation] = useState(initialParams?.get('location') || '');
  const [minimum, setMinimum] = useState(initialParams?.get('minimum') || '');
  const [maximum, setMaximum] = useState(initialParams?.get('maximum') || '');
  const [bedrooms, setBedrooms] = useState(initialParams?.get('bedrooms') || '');

  function submitSearch(event) {
    event.preventDefault();
    const params = new URLSearchParams({
      mode,
      location,
      minimum,
      maximum,
      bedrooms,
    });
    navigate(`/property-search?${params.toString()}`);
  }

  return (
    <section className="search-wrap" aria-label="Search demonstration properties">
      <form className="search-panel" onSubmit={submitSearch}>
        <div className="tabs" aria-label="Listing type">
          {['Buy', 'Rent'].map((tab) => (
            <button
              key={tab}
              className={mode === tab ? 'active' : ''}
              type="button"
              aria-pressed={mode === tab}
              onClick={() => setMode(tab)}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className={includeMinimum ? 'fields' : 'fields compact'}>
          <label>
            Location
            <input
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              placeholder="Guildford or area"
            />
          </label>
          {includeMinimum && (
            <label>
              Minimum price
              <select value={minimum} onChange={(event) => setMinimum(event.target.value)}>
                <option value="">No minimum</option>
                <option value="500000">£500,000</option>
                <option value="750000">£750,000</option>
                <option value="1000000">£1,000,000</option>
              </select>
            </label>
          )}
          <label>
            Maximum price
            <select value={maximum} onChange={(event) => setMaximum(event.target.value)}>
              <option value="">No maximum</option>
              <option value="750000">£750,000</option>
              <option value="1000000">£1,000,000</option>
              <option value="1500000">£1,500,000</option>
            </select>
          </label>
          <label>
            Bedrooms
            <select value={bedrooms} onChange={(event) => setBedrooms(event.target.value)}>
              <option value="">Any</option>
              <option value="3">3+</option>
              <option value="4">4+</option>
              <option value="5">5+</option>
            </select>
          </label>
          <button className="btn dark" type="submit">Search Properties</button>
        </div>
        <a className="view-all" href="/property-search">
          View all properties <span aria-hidden="true">→</span>
        </a>
      </form>
    </section>
  );
}

function SectionIntro({ eyebrow, title, action, href, headingId }) {
  return (
    <div className="section-intro">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 id={headingId}>{title}</h2>
      </div>
      {action && (
        <a className="text-link" href={href}>
          {action} <span aria-hidden="true">↗</span>
        </a>
      )}
    </div>
  );
}

function PropertyCard({ property }) {
  return (
    <article className="property-card">
      <a href={`/property/${property.id}`}>
        <div className="image-wrap">
          <img
            src={property.img}
            alt={`Illustrative demonstration image for ${property.name}`}
            loading="lazy"
          />
          <span>Demonstration property</span>
        </div>
        <div className="property-info">
          <div>
            <h3>{property.name}</h3>
            <p>{property.area}</p>
          </div>
          <strong>{formatPrice(property.price)}</strong>
        </div>
        <div className="property-meta">
          <span>{property.beds} bedrooms</span>
          <span>{property.baths} bathrooms</span>
          <span>View {property.name} <span aria-hidden="true">↗</span></span>
        </div>
      </a>
    </article>
  );
}

function Why() {
  const principles = [
    ['01', 'Thoughtful representation'],
    ['02', 'Clarity and care'],
    ['03', 'A modern approach'],
  ];
  return (
    <section className="why section-dark" aria-labelledby="approach-heading">
      <div className="why-copy">
        <p className="eyebrow">Our approach</p>
        <h2 id="approach-heading">A quieter, more considered way to move.</h2>
        <p>
          Highfield &amp; Croft is a fictional demonstration concept built
          around a simple idea: property should feel personal, clear and
          carefully represented.
        </p>
      </div>
      <div className="principles">
        {principles.map(([number, label]) => (
          <div className="principle" key={number}>
            <span>{number}</span>
            <h3>{label}</h3>
            <i aria-hidden="true">↗</i>
          </div>
        ))}
      </div>
    </section>
  );
}

function EditorialCard({ title, text, img, alt, href }) {
  return (
    <a className="editorial-card" href={href}>
      <img src={img} alt={alt} loading="lazy" />
      <div className="editorial-overlay" />
      <div className="editorial-copy">
        <p className="eyebrow">Highfield &amp; Croft</p>
        <h2>{title}</h2>
        <p>{text}</p>
        <span>Explore {title} <span aria-hidden="true">↗</span></span>
      </div>
    </a>
  );
}

function Areas() {
  return (
    <section className="areas section" aria-labelledby="areas-heading">
      <div className="area-image">
        <img src={images.street} alt="Illustrative fictional street scene in Surrey" loading="lazy" />
      </div>
      <div className="area-copy">
        <p className="eyebrow">Local perspective</p>
        <h2 id="areas-heading">Guildford &amp; Surrey</h2>
        <p>
          Explore a demonstration editorial view of the places around
          Guildford and Surrey that shape this concept.
        </p>
        <div className="area-list">
          <a href="/guildford"><span>01</span>Guildford<b aria-hidden="true">↗</b></a>
          <a href="/godalming"><span>02</span>Godalming<b aria-hidden="true">↗</b></a>
          <a href="/cranleigh"><span>03</span>Cranleigh<b aria-hidden="true">↗</b></a>
        </div>
        <a className="text-link" href="/surrey-area-guide">
          Explore the Surrey area guide <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}

function Valuation() {
  return (
    <section className="valuation" aria-labelledby="valuation-heading">
      <div>
        <p className="eyebrow">Your next move</p>
        <h2 id="valuation-heading">Considering your next move?</h2>
        <p>Explore a fictional enquiry journey about your property and plans.</p>
      </div>
      <a className="btn light" href="/valuation">Request a Valuation</a>
    </section>
  );
}

function JournalSection() {
  return (
    <section className="section journal" aria-labelledby="journal-heading">
      <SectionIntro
        eyebrow="The Journal"
        title="Useful perspective, thoughtfully written."
        action="View Journal"
        href="/journal"
        headingId="journal-heading"
      />
      <JournalCards items={journal} />
    </section>
  );
}

function JournalCards({ items }) {
  return (
    <div className="journal-grid">
      {items.map((item) => (
        <article className="journal-card" key={item.category}>
          <a href={item.href}>
            <img src={item.img} alt={item.alt} loading="lazy" />
            <div>
              <p>{item.category}</p>
              <h3>{item.title}</h3>
              <span>{item.text}</span>
              <b>Explore {item.category} <span aria-hidden="true">↗</span></b>
            </div>
          </a>
        </article>
      ))}
    </div>
  );
}

function FinalCTA() {
  return (
    <section className="final-cta" aria-labelledby="final-cta-heading">
      <p className="eyebrow">Highfield &amp; Croft Residential</p>
      <h2 id="final-cta-heading">Find your place in Surrey.</h2>
      <div className="actions">
        <a className="btn light" href="/buy">Explore Properties</a>
        <a className="text-link light-text" href="/valuation">
          Request a Valuation <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <div className="footer-main">
        <div className="footer-brand">
          <a href="/" aria-label="Highfield & Croft Residential home">
            <h2>HIGHFIELD &amp; CROFT</h2>
            <p>RESIDENTIAL</p>
          </a>
          <span>Guildford &amp; Surrey</span>
          <div className="footer-social" aria-label="Social media, demonstration only">
            {socialPlatforms.map((platform) => (
              <SocialIcon key={platform} platform={platform} className="footer-social-icon" />
            ))}
          </div>
          <a
            className="footer-credit"
            href="https://versarange.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Website by VersaRange Digital
          </a>
        </div>
        <div className="footer-links">
          <div>
            <b>Explore</b>
            <a href="/buy">Buy</a>
            <a href="/property-search">Property Search</a>
            <a href="/sell">Sell</a>
            <a href="/let">Let</a>
            <a href="/letting-services">Letting Services</a>
          </div>
          <div>
            <b>Discover</b>
            <a href="/areas">Areas</a>
            <a href="/guildford">Guildford</a>
            <a href="/surrey-area-guide">Surrey Area Guide</a>
            <a href="/about">About</a>
            <a href="/journal">Journal</a>
          </div>
          <div>
            <b>Information</b>
            <a href="/property-guides">Property Guides</a>
            <a href="/local-guides">Local Guides</a>
            <a href="/market-insights">Market Insights</a>
            <a href="/contact">Contact</a>
            <a href="/privacy">Privacy Policy</a>
            <a href="/cookies">Cookies</a>
            <a href="/terms">Terms &amp; Conditions</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>
          Demonstration Project — Concept created by{' '}
          VersaRange Digital
        </span>
        <span>Fictional demonstration website</span>
      </div>
    </footer>
  );
}

function ContentPage({ path }) {
  const content = pageCopy[path];
  if (!content) {
    return (
      <>
        <DemoBar />
        <section className="page-hero">
          <p className="eyebrow">404 · Page not found</p>
          <h1>This page isn’t here.</h1>
          <p>The address may be incorrect, or the page may have moved.</p>
          <a className="btn light" href="/">Return to home</a>
        </section>
      </>
    );
  }

  const isSearchCategory = [
    '/journal',
    '/property-guides',
    '/local-guides',
    '/market-insights',
  ].includes(path);
  const isAreaPage = [
    '/areas',
    '/guildford',
    '/godalming',
    '/cranleigh',
    '/surrey-area-guide',
  ].includes(path);
  const isEnquiry = path === '/valuation' || path === '/contact';
  const isBuying = path === '/buy';
  const isSellingOrLetting = [
    '/sell',
    '/let',
    '/letting-services',
  ].includes(path);

  return (
    <>
      <DemoBar />
      <PageHero title={content.title} heading={content.heading} intro={content.intro} />
      {isSearchCategory ? (
        <section className="section">
          <div className="category-links" aria-label="Journal categories">
            <a href="/property-guides">Property Guides</a>
            <a href="/local-guides">Local Guides</a>
            <a href="/market-insights">Market Insights</a>
          </div>
          <JournalCards
            items={
              path === '/property-guides'
                ? [journal[0]]
                : path === '/local-guides'
                  ? [journal[1]]
                  : path === '/market-insights'
                    ? [journal[2]]
                    : journal
            }
          />
        </section>
      ) : isAreaPage ? (
        <Areas />
      ) : isBuying ? (
        <section className="section" aria-labelledby="buy-listings-heading">
          <SectionIntro
            eyebrow="Fictional demonstration listings"
            title="Selected homes."
            headingId="buy-listings-heading"
          />
          <div className="property-grid">
            {properties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
          <a className="text-link section-action" href="/property-search">
            Search demonstration properties <span aria-hidden="true">↗</span>
          </a>
        </section>
      ) : isEnquiry ? (
        <EnquiryForm title={content.title} intro={content.intro} />
      ) : isSellingOrLetting ? (
        <section className="copy-page">
          <p>{content.intro}</p>
          <p>
            All services on this website are illustrative only. This concept
            does not represent a real estate agency or offer a real property
            service.
          </p>
          <a className="btn dark" href="/valuation">Request a Valuation</a>
          {path === '/let' && (
            <a className="text-link section-action" href="/letting-services">
              Explore Letting Services <span aria-hidden="true">↗</span>
            </a>
          )}
        </section>
      ) : (
        <section className="copy-page">
          <p>{content.intro}</p>
          <p>
            {demonstration}. All properties, people, prices and content on this
            site are fictional demonstration content and should not be
            interpreted as real listings, claims or transactions.
          </p>
        </section>
      )}
    </>
  );
}

function PageHero({ title, heading, intro }) {
  return (
    <section className="page-hero">
      <p className="eyebrow">Highfield &amp; Croft Residential</p>
      <h1>{title}</h1>
      <p className="page-heading">{heading}</p>
      <p>{intro}</p>
    </section>
  );
}

function PropertySearch({ params }) {
  const mode = params.get('mode') || 'Buy';
  const location = params.get('location') || '';
  const minimum = Number(params.get('minimum')) || 0;
  const maximum = Number(params.get('maximum')) || Infinity;
  const bedrooms = Number(params.get('bedrooms')) || 0;
  const filtered = properties.filter((property) => {
    const matchesLocation =
      !location ||
      `${property.area} ${property.name}`.toLowerCase().includes(location.toLowerCase());
    return (
      mode === 'Buy' &&
      matchesLocation &&
      property.price >= minimum &&
      property.price <= maximum &&
      property.beds >= bedrooms
    );
  });

  return (
    <>
      <DemoBar />
      <PageHero
        title="Property Search"
        heading="Search fictional properties by location, price and bedrooms."
        intro="This demonstration search covers the example properties in Guildford, Godalming and Cranleigh."
      />
      <SearchPanel initialParams={params} includeMinimum={false} />
      <section className="section search-results" aria-live="polite">
        <SectionIntro
          eyebrow={`${filtered.length} demonstration ${filtered.length === 1 ? 'property' : 'properties'}`}
          title={filtered.length ? 'Matching homes.' : 'No matching homes.'}
        />
        {filtered.length ? (
          <div className="property-grid">
            {filtered.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <p className="empty-results">
            {mode === 'Rent'
              ? 'No rental demonstration listings are included.'
              : 'No demonstration listings match those search details. Try broadening your search.'}
          </p>
        )}
        <a className="text-link section-action" href="/buy">
          Browse all demonstration properties <span aria-hidden="true">↗</span>
        </a>
      </section>
    </>
  );
}

function PropertyDetail({ id }) {
  const property = properties.find((item) => item.id === id);
  if (!property) {
    return <ContentPage path="/property-not-found" />;
  }

  return (
    <>
      <DemoBar />
      <section className="detail-hero">
        <img
          src={property.img}
          alt={`Illustrative demonstration image for ${property.name}`}
        />
        <div>
          <p className="eyebrow">Fictional demonstration property</p>
          <h1>{property.name}</h1>
          <p>{property.area}</p>
          <strong>{formatPrice(property.price)}</strong>
        </div>
      </section>
      <section className="detail-body">
        <div>
          <p className="eyebrow">Property overview</p>
          <h2>What is included in this property demonstration?</h2>
          <p>
            This fictional demonstration property does not represent a real
            listing or transaction. No further property details are supplied
            in this concept.
          </p>
          <div className="detail-stats">
            <b>{property.beds}<span>Bedrooms</span></b>
            <b>{property.baths}<span>Bathrooms</span></b>
          </div>
        </div>
        <div className="side-card">
          <p>Explore the demonstration enquiry journey.</p>
          <a className="btn dark" href="/contact">Make an enquiry</a>
        </div>
      </section>
    </>
  );
}

function EnquiryForm({ title, intro }) {
  const [submitted, setSubmitted] = useState(false);
  return (
    <section className="form-section">
      <div className="form-intro">
        <p className="eyebrow">Demonstration enquiry</p>
        <h2>{title}</h2>
        <p>{intro}</p>
        <p className="form-notice">
          Do not enter personal or sensitive information. This form is for
          demonstration only and does not send or store your details.
        </p>
      </div>
      {submitted ? (
        <div className="success" role="status">
          <h3>Thank you.</h3>
          <p>
            The demonstration form was completed locally. No submission was
            sent or stored.
          </p>
          <button className="text-link" type="button" onClick={() => setSubmitted(false)}>
            Submit another <span aria-hidden="true">↗</span>
          </button>
        </div>
      ) : (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            setSubmitted(true);
          }}
        >
          <label>
            Name
            <input autoComplete="name" name="name" required />
          </label>
          <label>
            Email
            <input autoComplete="email" name="email" type="email" required />
          </label>
          <label>
            Phone <span className="optional">(optional)</span>
            <input autoComplete="tel" name="phone" type="tel" />
          </label>
          <label>
            Message
            <textarea name="message" rows="6" required />
          </label>
          <button className="btn dark" type="submit">Submit demonstration form</button>
        </form>
      )}
    </section>
  );
}

function formatPrice(price) {
  return `£${price.toLocaleString('en-GB')}`;
}

createRoot(document.getElementById('root')).render(<App />);
