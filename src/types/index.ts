export type PropertyCategory = 
  | 'primary' 
  | 'resale' 
  | 'rental' 
  | 'second-home' 
  | 'land' 
  | 'redevelopment';

export type PropertyType = 
  | 'Apartment' 
  | 'Penthouse' 
  | 'Villa' 
  | 'Plot' 
  | 'Estate' 
  | 'Commercial';

export interface Property {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  category: PropertyCategory;
  propertyType: PropertyType;
  price: number;
  priceDisplay: string;
  location: string;
  locality: string;
  city: string;
  bedrooms?: number;
  bathrooms?: number;
  carpetArea?: string;
  plotArea?: string;
  images: string[];
  description: string;
  features: string[];
  amenities: string[];
  nearby: { label: string; distance: string }[];
  possession: string;
  constructionStatus: 'Ready Possession' | 'Under Construction' | 'Newly Launched' | 'Immediate Possession';
  furnishingStatus?: 'Unfurnished' | 'Semi-Furnished' | 'Fully Furnished';
  reraNumber?: string;
  isFeatured: boolean;
  isDemoData: boolean;
  verificationStatus: 'Verified by KLOUD' | 'Developer Verified' | 'Demonstration Listing';
  published: boolean;
  createdAt: string;
  // Luxury Landmark Attributes
  developer?: string;
  creativeImage?: string;
  subheading?: string;
  mainHeadline?: string;
  priceRevisionNote?: string;
  isPriceIndicative?: boolean;
  reraRegistrationLink?: string;
  configurationsAvailable?: string[];
  towerBreakdown?: { name: string; storeys: string }[];
  habitableFloors?: string;
  availableFloors?: string;
  clubhouseDetails?: string;
  balconyDetails?: string;
  ceilingHeight?: string;
  possessionRera?: string;
  possessionInternal?: string;
  landParcel?: string;
  disclaimerText?: string;
  specificEnquiryType?: 'imperial' | 'aranya' | 'raaya' | 'minerva' | 'address-gs' | 'veda-monteza' | 'standard';
  badgeText?: string;
  ctaPrimaryText?: string;
  planningAuthority?: string;
  officialReferenceUrl?: string;
  mapLink?: string;
  phaseReraBreakdown?: {
    phase: string;
    towerOrWing: string;
    reraNumber: string;
    possession?: string;
    status?: string;
    link?: string;
  }[];
  upcomingInfrastructure?: {
    name: string;
    status: 'Operational' | 'Under Construction' | 'Proposed / Upcoming';
    label?: string;
  }[];
  floorPlanDetails?: {
    configuration: string;
    carpetArea: string;
    description?: string;
    image?: string;
  }[];
}

export type LandPublicationStatus = 
  | 'PROPOSED GROWTH CENTRE' 
  | 'PLANNED NEW TOWN' 
  | 'LOCATION EXPLORATION' 
  | 'PRE-LAUNCH / VERIFICATION PENDING' 
  | 'VERIFIED LISTING';

export interface LandOpportunity {
  id: string;
  slug: string;
  displayName: string;
  secondaryTitle?: string;
  category: 'growth-corridor' | 'new-town' | 'location-exploration' | 'plotted-development' | 'second-home-destination';
  location: string;
  district: string;
  listingType: string;
  headline: string;
  description: string;
  image: string;
  priceDisplay?: string;
  plotArea?: string;
  planningAuthority?: string;
  officialReferenceUrl?: string;
  verificationDate?: string;
  highlights: string[];
  disclaimerText: string;
  publicationStatus: LandPublicationStatus;
  statusBadgeText: string;
  secondaryBadgeText?: string;
  enquiryLocation: string;
  enquiryVertical: string;
  enquiryCategories?: string[];
  ctaPrimaryText: string;
  ctaSecondaryText: string;
}

export type LeadSource = 
  | 'Entry Modal' 
  | 'Homepage Hero' 
  | 'Property Details' 
  | 'Buy Page' 
  | 'Rent Page' 
  | 'Second Homes' 
  | 'Land' 
  | 'Redevelopment' 
  | 'Contact Page' 
  | 'Navbar CTA'
  | 'Finance Page'
  | 'Registration Form'
  | 'Property Search';

export type ServiceVertical = 
  | 'Primary Market' 
  | 'Secondary Market' 
  | 'Second Homes & Land' 
  | 'Redevelopment Consulting' 
  | 'Rental' 
  | 'Finance & Home Loan'
  | 'Client Registration'
  | 'General Consultation'
  | 'Property Search Interest';

export type ContactMethod = 'Phone Call' | 'WhatsApp' | 'Email';

export type LeadStatus = 
  | 'New' 
  | 'Contacted' 
  | 'Qualified' 
  | 'Site Visit Scheduled' 
  | 'Negotiation' 
  | 'Converted' 
  | 'Closed';

export interface Lead {
  id: string; // e.g. KR-2026-10492
  createdAt: string;
  fullName: string;
  phone: string;
  email: string;
  enquirySource: LeadSource;
  serviceVertical: ServiceVertical;
  preferredLocation: string;
  budgetRange: string;
  preferredContactMethod: ContactMethod;
  propertyId?: string;
  propertyTitle?: string;
  message?: string;
  leadStatus: LeadStatus;
  assignedTo?: string;
  notes?: string[];
  consentStatus: boolean;
  propertyRequirement?: string; // e.g. Consultancy for Redevelopment, Explore Redevelopment Opportunities
  roleInSociety?: string; // For redevelopment enquiries
  buildingAge?: string; // For redevelopment enquiries
  numberOfUnits?: string; // For redevelopment enquiries
  // Finance & Home Loan parameters
  employmentType?: 'Salaried' | 'Self-employed';
  approxPropertyValue?: string;
  requiredLoanAmount?: string;
  existingLoanObligations?: string;
  preferredCallbackTime?: string;
  // Client Registration parameters
  dateOfBirth?: string;
  whatsappNumber?: string;
  residentialAddress?: string;
  cityPin?: string;
  panNumber?: string;
  purposeOfEngagement?: string[];
  propertyType?: string;
  configuration?: string;
  preferredTimeline?: string;
  acceptedFeeTerms?: boolean;
  clientSignature?: string;
  declarationPlace?: string;
  declarationDate?: string;
  feeStructure?: string;
  gstStatus?: string;
  paymentMilestones?: string;
  specialTerms?: string;
  // Extended Project & Lead Metadata
  developerName?: string;
  projectSlug?: string;
  pageUrl?: string;
  selectedConfig?: string;
  selectedFloorPlan?: string;
  selectedFloorRange?: string;
  enquiryButtonSource?: string;
  isSiteVisit?: boolean;
  emailDeliveryStatus?: 'SENT' | 'SIMULATED' | 'FAILED';
  emailError?: string;
  customFields?: Record<string, any>;
}

export interface FilterState {
  intent: 'all' | 'buy' | 'rent' | 'land';
  category: 'all' | PropertyCategory;
  locality: string;
  propertyType: string;
  minBudget: number;
  maxBudget: number;
  bedrooms: string;
  developer?: string;
  constructionStatus?: string;
  searchQuery: string;
  sortBy: 'recent' | 'price-asc' | 'price-desc';
}
