import { Property } from '../types';

export const CANONICAL_DOMAIN = 'https://www.kloudrealty.in';
export const FIRM_MAHARERA_ID = 'A031172501659';
export const DEFAULT_OG_IMAGE = `${CANONICAL_DOMAIN}/images/hero_architecture_1785684802035.jpg`;

export interface PageSeoConfig {
  title: string;
  description: string;
  keywords: string;
  canonicalPath: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
  ogImageAlt?: string;
  robots?: string;
  breadcrumbs: { name: string; path: string }[];
}

const STATIC_PAGE_SEO: Record<string, PageSeoConfig> = {
  '/': {
    title: 'KLOUD REALTY | Real Estate Consultant in Mumbai',
    description:
      'Discover premium residential properties, new projects, resale homes and real estate advisory services across Mumbai with KLOUD REALTY.',
    keywords:
      'Real Estate Consultant in Mumbai, Real Estate Advisory Mumbai, Property Consultant Mumbai, Real Estate Company Mumbai, Luxury Real Estate Mumbai, Property Investment Mumbai, KLOUD REALTY',
    canonicalPath: '/',
    ogImageAlt: 'KLOUD REALTY — Real Estate Consultant in Mumbai',
    breadcrumbs: [{ name: 'Home', path: '/' }]
  },
  '/primary-market': {
    title: 'New Residential Projects in Mumbai | KLOUD REALTY',
    description:
      'Explore MahaRERA-verified new residential projects & luxury apartments in Worli, Byculla, Sewri, Lalbaug & Prabhadevi with KLOUD REALTY.',
    keywords:
      'New Residential Projects in Mumbai, Under Construction Projects Mumbai, Luxury Apartments in Mumbai, Residential Projects in Sewri, Luxury Properties in Worli, Properties in Byculla, Properties in Prabhadevi',
    canonicalPath: '/primary-market',
    ogImageAlt: 'New Residential Projects in South Mumbai — KLOUD REALTY',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Primary Market', path: '/primary-market' }
    ]
  },
  '/buy': {
    title: 'Residential Properties for Sale in Mumbai | KLOUD REALTY',
    description:
      'Browse curated residential properties, luxury apartments and verified resale homes in South Mumbai & across Mumbai with KLOUD REALTY.',
    keywords:
      'Residential Properties in Mumbai, Luxury Apartments in Mumbai, Flats in South Mumbai, Property Buying Consultancy Mumbai, Property Investment Mumbai',
    canonicalPath: '/buy',
    ogImageAlt: 'Residential Properties for Sale in Mumbai — KLOUD REALTY',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Buy Properties', path: '/buy' }
    ]
  },
  '/resale': {
    title: 'Verified Property Resale in Mumbai | KLOUD REALTY',
    description:
      'Find verified resale flats, ready-to-move apartments and luxury penthouses in Worli & South Mumbai with KLOUD REALTY resale advisory.',
    keywords:
      'Property Resale in Mumbai, Flats in South Mumbai, Luxury Properties in Worli, Property Consultant Mumbai, Real Estate Advisory Mumbai',
    canonicalPath: '/resale',
    ogImageAlt: 'Verified Resale Properties in Mumbai — KLOUD REALTY',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Resale Properties', path: '/resale' }
    ]
  },
  '/rent': {
    title: 'Luxury Flats for Rent in Mumbai | KLOUD REALTY',
    description:
      'Discover curated luxury flats and apartments for rent in Byculla, Worli & South Mumbai with transparent leasing advisory by KLOUD REALTY.',
    keywords:
      'Flats for Rent in Mumbai, Properties in Byculla, Luxury Apartments in Mumbai, Real Estate Advisory Mumbai',
    canonicalPath: '/rent',
    ogImageAlt: 'Curated Rental Residences in Mumbai — KLOUD REALTY',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Rent', path: '/rent' }
    ]
  },
  '/second-homes': {
    title: 'Luxury Second Homes in Karjat & Alibaug | KLOUD REALTY',
    description:
      'Explore luxury second homes, coastal villas in Alibaug and nature retreats in Karjat near Mumbai with guided due diligence by KLOUD REALTY.',
    keywords:
      'Real Estate Investment Opportunities Mumbai, Second Homes near Mumbai, Alibaug Coastal Villas, Karjat Second Homes, Property Investment in Mumbai',
    canonicalPath: '/second-homes',
    ogImage: `${CANONICAL_DOMAIN}/images/second-homes/karjat-nature-retreat.jpg`,
    ogImageAlt: 'Luxury Second Homes in Karjat and Alibaug — KLOUD REALTY',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Second Homes', path: '/second-homes' }
    ]
  },
  '/land': {
    title: 'Land Development Insights | Mumbai Reimagined | KLOUD REALTY',
    description:
      'Explore strategic land development opportunities across Raigad-Pen, KSC New Town (Mumbai 3.0), Mumbai 4.0 corridors, Pali, Khopoli & Mumbai Reimagined industry insights with KLOUD REALTY.',
    keywords:
      'Land Development Insights, Mumbai Reimagined, Real Estate Investment Opportunities Mumbai, Mumbai 3.0, Mumbai 4.0, Raigad Pen Growth Centre, KSC New Town, Land and Plots Near Mumbai',
    canonicalPath: '/land',
    ogImage: `${CANONICAL_DOMAIN}/images/land/land-hero-corridor.jpg`,
    ogImageAlt: 'Strategic Land and Plots Across Mumbai Growth Corridors — KLOUD REALTY',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Land', path: '/land' }
    ]
  },
  '/redevelopment': {
    title: 'Society Redevelopment Consultancy Mumbai | KLOUD REALTY',
    description:
      'Independent housing society redevelopment advisory in Mumbai. DCPR 2034 guidance, feasibility review and developer evaluation by KLOUD REALTY.',
    keywords:
      'Redevelopment Consultancy Mumbai, Real Estate Advisory Mumbai, Housing Society Redevelopment Mumbai, Property Consultant Mumbai',
    canonicalPath: '/redevelopment',
    ogImageAlt: 'Society Redevelopment Advisory in Mumbai — KLOUD REALTY',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Redevelopment', path: '/redevelopment' }
    ]
  },
  '/finance-home-loan': {
    title: 'Home Loan & Property Finance Advisory | KLOUD REALTY',
    description:
      'Structured home loan assistance, borrowing eligibility guidance and banking coordination for Mumbai residential properties with KLOUD REALTY.',
    keywords:
      'Property Buying Consultancy Mumbai, Home Loan Assistance Mumbai, Property Investment Mumbai, Real Estate Advisory Mumbai',
    canonicalPath: '/finance-home-loan',
    ogImageAlt: 'Home Loan and Property Financing Advisory in Mumbai — KLOUD REALTY',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Finance & Home Loan', path: '/finance-home-loan' }
    ]
  },
  '/about': {
    title: 'About KLOUD REALTY | Property Consultant in Mumbai',
    description:
      'Meet Abhishek Gupta and KLOUD REALTY, a MahaRERA-registered (A031172501659) real estate consultancy in Mazgaon serving buyers across Mumbai.',
    keywords:
      'Property Consultant Mumbai, Real Estate Consultants in Mumbai, Real Estate Company Mumbai, Abhishek Gupta, MahaRERA A031172501659',
    canonicalPath: '/about',
    ogImage: `${CANONICAL_DOMAIN}/images/about/abhishek-gupta-consultation.jpg`,
    ogImageAlt: 'Abhishek Gupta, Property Consultant at KLOUD REALTY in Mazgaon, Mumbai',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'About Us', path: '/about' }
    ]
  },
  '/contact': {
    title: 'Contact KLOUD REALTY | Mazgaon, South Mumbai Office',
    description:
      'Visit KLOUD REALTY in Mazgaon, Mumbai or call +91 86555 88880 for primary developments, resale homes, rentals and redevelopment advisory.',
    keywords:
      'Real Estate Consultant in Mumbai, KLOUD REALTY Mazgaon, Property Consultant South Mumbai, Real Estate Advisory Mumbai',
    canonicalPath: '/contact',
    ogImageAlt: 'Contact KLOUD REALTY Office in Mazgaon, South Mumbai',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact' }
    ]
  },
  '/privacy': {
    title: 'Privacy Policy | KLOUD REALTY Mumbai',
    description:
      'Read KLOUD REALTY privacy and client confidentiality practices for property enquiries and real estate advisory services in Mumbai.',
    keywords: 'KLOUD REALTY Privacy Policy, Mumbai Real Estate Advisory',
    canonicalPath: '/privacy',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Privacy Policy', path: '/privacy' }
    ]
  },
  '/terms': {
    title: 'Terms and Conditions | KLOUD REALTY Mumbai',
    description:
      'Review the terms and conditions governing KLOUD REALTY property advisory services and listings in Mumbai (MahaRERA A031172501659).',
    keywords: 'KLOUD REALTY Terms and Conditions, MahaRERA A031172501659',
    canonicalPath: '/terms',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Terms and Conditions', path: '/terms' }
    ]
  },
  '/disclaimer': {
    title: 'Regulatory Disclaimer | MahaRERA | KLOUD REALTY',
    description:
      'Official MahaRERA statutory disclosure (Firm Registration No. A031172501659) and advisory disclaimer for KLOUD REALTY in Mumbai.',
    keywords: 'KLOUD REALTY Regulatory Disclaimer, MahaRERA A031172501659 Mumbai',
    canonicalPath: '/disclaimer',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Regulatory Disclaimer', path: '/disclaimer' }
    ]
  },
  '/admin': {
    title: 'Admin Portal | KLOUD REALTY',
    description: 'Internal management portal for KLOUD REALTY.',
    keywords: 'KLOUD REALTY Admin',
    canonicalPath: '/admin',
    robots: 'noindex, nofollow',
    breadcrumbs: [{ name: 'Home', path: '/' }]
  }
};

function upsertMetaTag(attrName: 'name' | 'property', attrValue: string, content: string): void {
  if (typeof document === 'undefined') return;
  let el = document.querySelector(`meta[${attrName}="${attrValue}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(canonicalUrl: string): void {
  if (typeof document === 'undefined') return;
  let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', canonicalUrl);
}

function truncateDescription(text: string, maxLen = 158): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  return clean.slice(0, maxLen - 1).replace(/\s+\S*$/, '') + '…';
}

function buildPropertySeo(property: Property): PageSeoConfig {
  const slug = property.slug || property.id;
  const locality = property.locality || property.city || 'Mumbai';
  const developerText = property.developer ? ` by ${property.developer}` : '';
  const reraText = property.reraNumber ? ` MahaRERA: ${property.reraNumber}.` : '';
  const configText = property.carpetArea || property.plotArea || property.propertyType;

  const isVedaMonteza = slug === 'veda-monteza-alibaug';

  // Craft clean ~50-60 char title with project name + location
  let title = isVedaMonteza
    ? 'Veda Monteza – The Privileged 42 | Second Homes in Alibaug | KLOUD REALTY'
    : `${property.title}, ${locality} | KLOUD REALTY`;
  if (!isVedaMonteza && title.length > 62) {
    title = `${property.title} | ${locality} | KLOUD REALTY`;
  }
  if (!isVedaMonteza && title.length > 64) {
    title = `${property.title} | KLOUD REALTY`;
  }

  const rawDesc = isVedaMonteza
    ? 'Explore Veda Monteza – The Privileged 42, an exclusive development of 42 branded villa plots with 25 lifestyle amenities in Alibaug. Enquire with KLOUD REALTY.'
    : `Explore ${property.title}${developerText} in ${property.location}. ${configText}.${reraText} Guided advisory & site visits with KLOUD REALTY Mumbai.`;
  const description = isVedaMonteza ? rawDesc : truncateDescription(rawDesc, 158);

  const rawImg = property.creativeImage || property.images[0] || '/images/hero_architecture_1785684802035.jpg';
  const ogImage = rawImg.startsWith('http') ? rawImg : `${CANONICAL_DOMAIN}${rawImg}`;

  const categoryParent =
    property.category === 'primary'
      ? { name: 'Primary Market', path: '/primary-market' }
      : property.category === 'resale'
        ? { name: 'Resale Properties', path: '/resale' }
        : property.category === 'rental'
          ? { name: 'Rent', path: '/rent' }
          : property.category === 'second-home'
            ? { name: 'Second Homes', path: '/second-homes' }
            : property.category === 'land'
              ? { name: 'Land', path: '/land' }
              : { name: 'Buy Properties', path: '/buy' };

  const locationKeywords = [
    `${property.title} ${locality}`,
    `Properties in ${locality}`,
    `Residential Properties in ${property.city || 'Mumbai'}`,
    property.category === 'primary' ? 'New Residential Projects in Mumbai' : '',
    property.category === 'rental' ? 'Flats for Rent in Mumbai' : '',
    property.category === 'resale' ? 'Property Resale in Mumbai' : '',
    'Real Estate Consultant in Mumbai'
  ]
    .filter(Boolean)
    .join(', ');

  return {
    title,
    description,
    keywords: locationKeywords,
    canonicalPath: `/property/${slug}`,
    ogType: 'article',
    ogImage,
    ogImageAlt: `${property.title} in ${locality}, ${property.city || 'Mumbai'} — KLOUD REALTY`,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      categoryParent,
      { name: property.title, path: `/property/${slug}` }
    ]
  };
}

function buildDynamicSchema(config: PageSeoConfig, property?: Property) {
  const canonicalUrl = `${CANONICAL_DOMAIN}${config.canonicalPath}`;
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: config.title,
      description: config.description,
      isPartOf: { '@id': `${CANONICAL_DOMAIN}/#website` },
      about: { '@id': `${CANONICAL_DOMAIN}/#organization` },
      inLanguage: 'en-IN'
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      itemListElement: config.breadcrumbs.map((crumb, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: crumb.name,
        item: `${CANONICAL_DOMAIN}${crumb.path}`
      }))
    }
  ];

  if (property) {
    const listingSchema: Record<string, unknown> = {
      '@type': 'RealEstateListing',
      '@id': `${canonicalUrl}#listing`,
      name: property.title,
      description: property.description,
      url: canonicalUrl,
      image: (property.images || []).slice(0, 4).map((img) =>
        img.startsWith('http') ? img : `${CANONICAL_DOMAIN}${img}`
      ),
      broker: { '@id': `${CANONICAL_DOMAIN}/#organization` },
      address: {
        '@type': 'PostalAddress',
        streetAddress: property.location,
        addressLocality: property.locality || property.city || 'Mumbai',
        addressRegion: 'Maharashtra',
        addressCountry: 'IN'
      }
    };

    if (property.reraNumber) {
      listingSchema.identifier = {
        '@type': 'PropertyValue',
        name: 'Project MahaRERA Registration Number',
        value: property.reraNumber
      };
    }

    graph.push(listingSchema);
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph
  };
}

export const seoService = {
  getConfigForRoute(route: string, property?: Property): PageSeoConfig {
    const cleanRoute = route === '/home-loan' ? '/finance-home-loan' : route;
    if (cleanRoute.startsWith('/property/') && property) {
      return buildPropertySeo(property);
    }
    return STATIC_PAGE_SEO[cleanRoute] || STATIC_PAGE_SEO['/'];
  },

  applySeoForRoute(route: string, property?: Property): void {
    if (typeof document === 'undefined') return;

    const config = this.getConfigForRoute(route, property);
    const canonicalUrl = `${CANONICAL_DOMAIN}${config.canonicalPath}`;
    const ogImage = config.ogImage || DEFAULT_OG_IMAGE;
    const ogImageAlt = config.ogImageAlt || config.title;
    const robots =
      config.robots || 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

    document.title = config.title;

    upsertMetaTag('name', 'description', config.description);
    upsertMetaTag('name', 'keywords', config.keywords);
    upsertMetaTag('name', 'robots', robots);

    upsertCanonical(canonicalUrl);

    // Open Graph
    upsertMetaTag('property', 'og:site_name', 'KLOUD REALTY');
    upsertMetaTag('property', 'og:locale', 'en_IN');
    upsertMetaTag('property', 'og:type', config.ogType || 'website');
    upsertMetaTag('property', 'og:title', config.title);
    upsertMetaTag('property', 'og:description', config.description);
    upsertMetaTag('property', 'og:url', canonicalUrl);
    upsertMetaTag('property', 'og:image', ogImage);
    upsertMetaTag('property', 'og:image:alt', ogImageAlt);

    // Twitter Card
    upsertMetaTag('name', 'twitter:card', 'summary_large_image');
    upsertMetaTag('name', 'twitter:title', config.title);
    upsertMetaTag('name', 'twitter:description', config.description);
    upsertMetaTag('name', 'twitter:image', ogImage);
    upsertMetaTag('name', 'twitter:image:alt', ogImageAlt);

    // Dynamic JSON-LD Schema
    let schemaEl = document.getElementById('kloud-dynamic-schema') as HTMLScriptElement | null;
    if (!schemaEl) {
      schemaEl = document.createElement('script');
      schemaEl.id = 'kloud-dynamic-schema';
      schemaEl.type = 'application/ld+json';
      document.head.appendChild(schemaEl);
    }
    schemaEl.textContent = JSON.stringify(buildDynamicSchema(config, property));
  }
};
