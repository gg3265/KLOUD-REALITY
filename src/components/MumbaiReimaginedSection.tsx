import React from 'react';
import {
  Newspaper,
  Calendar,
  MapPin,
  Building2,
  ExternalLink,
  Compass,
  ArrowRight,
  Info,
  ImagePlus,
  Layers,
  Award,
  Sparkles,
} from 'lucide-react';

interface MumbaiReimaginedSectionProps {
  onOpenConsultation: (
    vertical?: string,
    propertyTitle?: string,
    propertyId?: string,
    location?: string
  ) => void;
}

interface NewsArticle {
  id: string;
  editionTag: string;
  headline: string;
  source: string;
  publishedDate: string;
  url: string;
  summary: string;
  image: string;
  imageAlt: string;
}

interface DevelopmentThemeCard {
  id: string;
  badge: string;
  statusNote: string;
  heading: string;
  description: string;
  themes: string[];
  image: string;
  imageAlt: string;
}

const TIMES_OF_INDIA_ARTICLES: NewsArticle[] = [
  {
    id: 'toi-sustainable-modern-city',
    editionTag: 'PRESS CLIPPING 01 · URBAN PLANNING',
    headline: 'Mumbai Reimagined: A Sustainable, Modern City',
    source: 'The Times of India',
    publishedDate: '7 December 2026',
    url: 'https://timesofindia.indiatimes.com/city/mumbai/mumbai-reimagined-a-sustainable-modern-city/articleshow/136532755.cms',
    summary:
      "Coverage of Mumbai's future development strategy, including urban renewal, new development centres, improved mobility and sustainable city planning.",
    image: '/images/hero_architecture_1785684802035.jpg',
    imageAlt: 'Mumbai urban architecture representing city renewal and sustainable planning',
  },
  {
    id: 'toi-infrastructure-housing-growth',
    editionTag: 'PRESS CLIPPING 02 · INFRASTRUCTURE',
    headline:
      "Mumbai's Infrastructure Push to Drive Housing Growth, Say Developers, Root for Green Urban Upgrades",
    source: 'The Times of India',
    publishedDate: '7 December 2026',
    url: 'https://timesofindia.indiatimes.com/city/mumbai/mumbais-infrastructure-push-to-drive-housing-growth-say-developers-root-for-green-urban-upgrades/articleshow/136533037.cms',
    summary:
      'Real estate industry perspectives on infrastructure expansion, housing demand, connectivity and sustainable urban development.',
    image: '/images/land/raigad-pen-growth-centre.jpg',
    imageAlt: 'Regional corridor and transport landscape connected to Mumbai Metropolitan Region growth',
  },
  {
    id: 'toi-four-mega-projects',
    editionTag: 'PRESS CLIPPING 03 · REGIONAL GROWTH',
    headline: "Mumbai Reimagined: Four Mega Projects to Power Region's Future",
    source: 'The Times of India',
    publishedDate: '3 December 2026',
    url: 'https://timesofindia.indiatimes.com/city/mumbai/mumbai-reimagined-four-mega-projects-to-power-regions-future/articleshow/136427280.cms',
    summary:
      'An overview of major regional development themes, including Mumbai 3.0, Mumbai 4.0, emerging growth centres and infrastructure-led expansion.',
    image: '/images/land/ksc-new-town-mumbai-3.jpg',
    imageAlt: 'Conceptual master-planned growth centre visual for Mumbai 3.0 regional expansion',
  },
];

const DEVELOPMENT_THEME_CARDS: DevelopmentThemeCard[] = [
  {
    id: 'theme-mumbai-3',
    badge: 'MUMBAI 3.0',
    statusNote: 'Proposed & Developing Influence Zone',
    heading: 'THE NEXT GROWTH FRONTIER',
    description:
      'Mumbai 3.0 focuses on the Raigad-Pen region and the influence zone around Navi Mumbai International Airport, with a vision for integrated urban and economic development.',
    themes: [
      'Regional development planning',
      'Proposed integrated townships',
      'Airport-led development influence',
      'Manufacturing, logistics and employment opportunities',
    ],
    image: '/images/land/ksc-new-town-mumbai-3.jpg',
    imageAlt: 'Raigad-Pen and Mumbai 3.0 regional development corridor visualization',
  },
  {
    id: 'theme-mumbai-4',
    badge: 'MUMBAI 4.0',
    statusNote: 'Long-Term Regional Development Vision',
    heading: "EXPANDING THE REGION'S DEVELOPMENT HORIZON",
    description:
      'Mumbai 4.0 represents a broader regional development vision focused on the Vasai-Virar-Palghar belt, with proposed infrastructure and economic activity shaping its long-term planning.',
    themes: [
      'Regional infrastructure',
      'Vadhavan Port influence area',
      'Logistics and manufacturing',
      'Proposed connectivity improvements',
    ],
    image: '/images/land/land-hero-corridor.jpg',
    imageAlt: 'Mumbai 4.0 Vasai-Virar-Palghar long-term regional corridor landscape',
  },
  {
    id: 'theme-urban-redevelopment',
    badge: 'URBAN REDEVELOPMENT',
    statusNote: 'Ongoing Urban Renewal & City Planning',
    heading: 'REIMAGINING THE EXISTING CITY',
    description:
      "Mumbai's next development chapter also involves transforming existing urban areas through redevelopment, cluster planning, improved mobility and more sustainable neighbourhoods.",
    themes: [
      'Society redevelopment',
      'Cluster redevelopment',
      'Urban renewal',
      'Infrastructure and liveability',
    ],
    image: '/images/project_exterior_1785684820308.jpg',
    imageAlt: 'Modern redeveloped Mumbai residential skyline reflecting urban renewal',
  },
];

export const MumbaiReimaginedSection: React.FC<MumbaiReimaginedSectionProps> = ({
  onOpenConsultation,
}) => {
  return (
    <section
      id="mumbai-reimagined-feature"
      aria-labelledby="mumbai-reimagined-heading"
      className="py-20 sm:py-24 border-t border-white/10 bg-charcoal-950 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* =================================================================
            A. EDITORIAL HERO & CONFERENCE FEATURE
            ================================================================= */}
        <div className="rounded-sm bg-charcoal-900 border border-gold-500/35 overflow-hidden shadow-luxury">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Editorial Image Frame */}
            <div className="lg:col-span-5 relative min-h-[280px] sm:min-h-[360px] bg-charcoal-850 overflow-hidden">
              <img
                src="/images/hero_architecture_1785684802035.jpg"
                alt="Mumbai skyline and urban architecture representing the Mumbai Reimagined city development dialogue"
                width={1376}
                height={768}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/35 to-black/30" />

              {/* Gold Editorial Frame Inset */}
              <div className="absolute inset-4 border border-gold-500/35 pointer-events-none rounded-sm" />

              <div className="absolute top-6 left-6 right-6 flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-sm text-[10px] font-mono uppercase tracking-widest bg-charcoal-950/90 text-gold-400 border border-gold-500/40 backdrop-blur-md">
                  MUMBAI REIMAGINED: BUILDING A GLOBAL CITY
                </span>
              </div>

              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-sm bg-charcoal-950/90 border border-gold-500/30 backdrop-blur-md space-y-2">
                <div className="flex items-center gap-2 text-[11px] font-mono text-gold-400 uppercase tracking-wider">
                  <Building2 className="w-3.5 h-3.5 shrink-0" />
                  <span>Organised by The Times of India &amp; CREDAI-MCHI</span>
                </div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-softWhite/90">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-cyanBrand shrink-0" />
                    <span>4 December 2026</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-cyanBrand shrink-0" />
                    <span>Jio World Convention Centre, BKC, Mumbai</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Right Editorial Headline, Intro & Invitation Placeholder Panel */}
            <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between space-y-8">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-gold-500/10 border border-gold-500/30 text-gold-400 text-[11px] font-mono font-semibold uppercase tracking-widest">
                  <Sparkles className="w-3.5 h-3.5 text-gold-400" />
                  <span>INDUSTRY CONFERENCE &amp; NEWS COVERAGE | DECEMBER 2026</span>
                </div>

                <div>
                  <h2
                    id="mumbai-reimagined-heading"
                    className="font-serif text-3xl sm:text-5xl font-light text-white tracking-tight uppercase"
                  >
                    MUMBAI REIMAGINED
                  </h2>
                  <p className="font-serif italic text-lg sm:text-2xl text-gold-300 font-light mt-1.5">
                    Building a Global City. Shaping Tomorrow&apos;s Development Opportunities.
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-warmGray leading-relaxed font-sans max-w-2xl">
                  Conversations around infrastructure, regional expansion, sustainable urban planning and
                  redevelopment are shaping the next chapter of the Mumbai Metropolitan Region. KLOUD REALTY
                  follows these developments closely to help clients understand emerging land and property
                  opportunities.
                </p>

                {/* Structured Conference Fact Strip */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  <div className="p-3 rounded bg-charcoal-950 border border-white/10">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-warmGray block">
                      Organisers
                    </span>
                    <span className="text-xs font-medium text-white mt-0.5 block">
                      The Times of India &amp; CREDAI-MCHI
                    </span>
                  </div>
                  <div className="p-3 rounded bg-charcoal-950 border border-white/10">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-warmGray block">
                      Event Date
                    </span>
                    <span className="text-xs font-medium text-gold-400 mt-0.5 block">
                      4 December 2026
                    </span>
                  </div>
                  <div className="p-3 rounded bg-charcoal-950 border border-white/10">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-warmGray block">
                      Venue
                    </span>
                    <span className="text-xs font-medium text-white mt-0.5 block">
                      Jio World Convention Centre, BKC, Mumbai
                    </span>
                  </div>
                </div>
              </div>

              {/* B. CONFERENCE INVITATION PROFILE & ASSET PLACEHOLDER */}
              <div className="p-5 rounded-sm bg-charcoal-950 border border-gold-500/30 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                  {/* Profile Copy */}
                  <div className="sm:col-span-7 space-y-2">
                    <div className="flex items-center gap-2 text-[10.5px] font-mono uppercase tracking-widest text-cyanBrand">
                      <Award className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                      <span>CONFERENCE INVITATION</span>
                    </div>
                    <div>
                      <h3 className="font-serif text-lg font-medium text-white tracking-wide">
                        ABHISHEK GUPTA
                      </h3>
                      <span className="text-[11px] font-mono uppercase tracking-widest text-gold-400">
                        KLOUD REALTY
                      </span>
                    </div>
                    <p className="text-xs text-warmGray leading-relaxed">
                      Abhishek Gupta of KLOUD REALTY was invited to the Mumbai Reimagined: Building a
                      Global City conference, a platform bringing together voices from government, real
                      estate and urban development.
                    </p>
                  </div>

                  {/* Polished Visual Placeholder Awaiting Client Invitation / Event Assets */}
                  <div
                    className="sm:col-span-5 p-4 rounded-sm border border-dashed border-gold-500/40 bg-charcoal-900/80 text-center flex flex-col items-center justify-center min-h-[132px] space-y-2"
                    aria-label="Placeholder for official conference invitation and authorised event photographs"
                  >
                    <ImagePlus className="w-5 h-5 text-gold-400/80" />
                    <span className="text-[10px] font-mono uppercase tracking-widest text-gold-300 font-semibold">
                      Invitation &amp; Event Visual Slot
                    </span>
                    <p className="text-[10.5px] text-warmGray leading-snug">
                      Official invitation copy &amp; authorised conference photographs can be added here
                      upon client submission.
                    </p>
                  </div>
                </div>

                <p className="text-[10.5px] text-warmGray/80 border-t border-white/10 pt-2.5 leading-relaxed">
                  Editorial Note: Featured strictly as industry conference and media coverage. KLOUD REALTY
                  did not organise the conference and has no editorial affiliation with The Times of India
                  or CREDAI-MCHI.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* =================================================================
            C. PRESS COVERAGE — TIMES OF INDIA EDITORIAL NEWS CUTOUTS
            ================================================================= */}
        <div className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-5">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gold-400 mb-2">
                <Newspaper className="w-4 h-4 text-cyanBrand" />
                <span>EDITORIAL PRESS COVERAGE · ARCHIVED BRIEFINGS</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-light text-white tracking-tight">
                Conference Coverage in <span className="italic text-gold-400">The Times of India</span>
              </h3>
            </div>
            <p className="text-xs text-warmGray max-w-md leading-relaxed">
              Curated headlines, publication dates, and editorial summaries linking directly to the
              original published articles on The Times of India.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {TIMES_OF_INDIA_ARTICLES.map((article) => (
              <article
                key={article.id}
                className="bg-charcoal-900 border border-gold-500/25 hover:border-gold-500/50 rounded-sm overflow-hidden flex flex-col justify-between transition-all duration-300 shadow-luxury group"
              >
                <div>
                  {/* Newspaper Masthead Strip (Plain Attribution Only) */}
                  <div className="px-5 py-3 bg-charcoal-950 border-b-2 border-gold-500/40 flex items-center justify-between gap-2">
                    <span className="font-serif text-xs font-semibold uppercase tracking-wider text-white">
                      {article.source}
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-gold-400 shrink-0">
                      {article.publishedDate}
                    </span>
                  </div>

                  {/* Editorial Cutout Thumbnail */}
                  <div className="relative aspect-[16/9] bg-charcoal-850 overflow-hidden border-b border-white/10">
                    <img
                      src={article.image}
                      alt={article.imageAlt}
                      width={1376}
                      height={768}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-center grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900 via-transparent to-black/25" />
                    <span className="absolute bottom-2.5 left-3 px-2 py-0.5 rounded-sm bg-charcoal-950/90 border border-gold-500/30 text-[9.5px] font-mono uppercase tracking-widest text-gold-300">
                      {article.editionTag}
                    </span>
                  </div>

                  {/* Newspaper Column Rule Headline & Summary */}
                  <div className="p-6 space-y-3">
                    <div className="border-l-2 border-gold-500 pl-3.5">
                      <h4 className="font-serif text-lg sm:text-xl font-medium text-white leading-snug group-hover:text-gold-300 transition-colors">
                        {article.headline}
                      </h4>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-mono text-warmGray-400 pt-1">
                      <span>Source: {article.source}</span>
                      <span aria-hidden="true">•</span>
                      <span>Published: {article.publishedDate}</span>
                    </div>

                    <p className="text-xs sm:text-[13px] text-warmGray leading-relaxed pt-1 border-t border-white/10">
                      {article.summary}
                    </p>
                  </div>
                </div>

                {/* External Read Full Article Link */}
                <div className="px-6 pb-6 pt-2">
                  <a
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 px-4 rounded-sm border border-gold-500/40 bg-charcoal-950 hover:bg-gold-500 hover:text-charcoal-950 text-gold-300 text-xs font-semibold uppercase tracking-widest transition-colors flex items-center justify-center gap-2"
                  >
                    <span>Read Full Article</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* =================================================================
            D. LAND DEVELOPMENT OPPORTUNITY HIGHLIGHTS (3 INSIGHT CARDS)
            ================================================================= */}
        <div className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-5">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gold-400 mb-2">
                <Layers className="w-4 h-4 text-cyanBrand" />
                <span>REGIONAL PLANNING &amp; URBAN VISION</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-light text-white tracking-tight">
                Key Development Themes Across Mumbai &amp; MMR
              </h3>
            </div>
            <p className="text-xs text-warmGray max-w-md leading-relaxed">
              An editorial breakdown distinguishing regional growth visions, planned infrastructure
              corridors, and ongoing city renewal.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {DEVELOPMENT_THEME_CARDS.map((card) => (
              <div
                key={card.id}
                className="bg-charcoal-900 border border-white/10 hover:border-gold-500/40 rounded-sm overflow-hidden flex flex-col justify-between transition-all duration-300 shadow-luxury"
              >
                <div>
                  <div className="relative aspect-[16/9] bg-charcoal-850 overflow-hidden">
                    <img
                      src={card.image}
                      alt={card.imageAlt}
                      width={1376}
                      height={768}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900 via-black/25 to-black/30" />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-sm bg-charcoal-950/90 border border-gold-500/35 text-[10px] font-mono uppercase tracking-widest text-gold-400">
                      {card.badge}
                    </span>
                    <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-sm bg-charcoal-950/90 border border-cyanBrand/30 text-[10px] font-mono uppercase tracking-wider text-cyanBrand">
                      {card.statusNote}
                    </span>
                  </div>

                  <div className="p-6 space-y-4">
                    <div>
                      <h4 className="font-serif text-xl sm:text-2xl font-normal text-white tracking-tight">
                        {card.heading}
                      </h4>
                    </div>

                    <p className="text-xs sm:text-[13px] text-warmGray leading-relaxed">
                      {card.description}
                    </p>

                    <div className="pt-3 border-t border-white/10 space-y-2">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-gold-400 block">
                        Highlight Themes:
                      </span>
                      <ul className="space-y-1.5">
                        {card.themes.map((theme, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-xs text-softWhite/90 leading-relaxed"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-gold-500 shrink-0 mt-1.5" />
                            <span>{theme}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Clear Statutory Planning Status Distinction Note */}
          <div className="p-4 sm:p-5 rounded-sm bg-charcoal-900/90 border border-white/10 flex items-start gap-3 text-xs text-warmGray leading-relaxed">
            <Info className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
            <p>
              <strong className="text-softWhite">Planning &amp; Infrastructure Advisory Notice:</strong>{' '}
              References to Mumbai 3.0, Mumbai 4.0, Vadhavan Port influence zones, proposed townships, and
              planned connectivity corridors reflect ongoing regional planning frameworks, approved projects,
              or long-term development visions — not completed infrastructure. Prospective buyers should
              independently verify official planning status, RERA filings, and title records without
              relying on speculative appreciation assumptions.
            </p>
          </div>
        </div>

        {/* =================================================================
            E. EDITORIAL CALL TO ACTION
            ================================================================= */}
        <div className="p-8 sm:p-10 rounded-sm bg-gradient-to-r from-charcoal-900 via-charcoal-850 to-charcoal-900 border border-gold-500/35 flex flex-col md:flex-row items-center justify-between gap-6 shadow-luxury">
          <div className="space-y-2 max-w-2xl text-center md:text-left">
            <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-gold-400">
              <Compass className="w-3.5 h-3.5 text-cyanBrand" />
              <span>INDEPENDENT LAND &amp; CORRIDOR ADVISORY</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-light text-white tracking-tight">
              Explore Land Development Opportunities with KLOUD REALTY
            </h3>
            <p className="text-xs sm:text-sm text-warmGray leading-relaxed">
              Connect with our advisory desk for transparent guidance across Raigad-Pen, KSC New Town,
              Pali, Khopoli, Alibaug, and wider MMR land corridors.
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              onOpenConsultation(
                'Second Homes & Land',
                'Land Development Opportunities — Mumbai Reimagined Advisory'
              )
            }
            className="w-full md:w-auto shrink-0 px-7 py-3.5 rounded-sm bg-gold-500 hover:bg-gold-400 text-charcoal-950 font-semibold text-xs uppercase tracking-widest transition-all shadow-gold-glow flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Discuss Your Land Requirements</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
