export interface CompanyInfo {
  name: string;
  legalName: string;
  tagline: string;
  established: number;
  gstNumber: string;
  gstYear: number;
  legalStatus: string;
  banker: string;
  natureOfBusiness: string[];
  location: {
    city: string;
    district: string;
    state: string;
    country: string;
    streetAddress: string;
    postalCode: string;
    fullAddress: string;
    mapsUrl: string;
    mapsEmbedUrl: string;
  };
  contact: {
    phone: string;
    phoneHref: string;
    whatsappNumber: string;
    phones: { display: string; href: string }[];
    email: string;
    indiamartUrl: string;
    responsePromise: string;
  };
  strengths: string[];
  aboutSummary: string;
  aboutExtended: string[];
}

export interface ServiceItem {
  slug: string;
  name: string;
  categorySlug: string;
  categoryName: string;
  shortDesc: string;
  description: string;
  applications: string[];
  benefits: string[];
  image: string;
  imageAlt: string;
}

export interface ProductItem {
  slug: string;
  name: string;
  categorySlug: string;
  categoryName: string;
  serviceSlug: string;
  shortDesc: string;
  description: string;
  specifications: string[];
  image: string;
  imageAlt: string;
}

export interface CategoryItem {
  slug: string;
  name: string;
  description: string;
  image: string;
}

export interface IndustryItem {
  slug: string;
  name: string;
  description: string;
  needs: string[];
  relatedServices: string[];
  image: string;
}

export interface PortfolioItem {
  slug: string;
  title: string;
  category: string;
  caption: string;
  image: string;
  isIllustrative?: boolean;
}

export interface ProcessStage {
  step: number;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}
