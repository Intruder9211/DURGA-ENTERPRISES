import type { CompanyInfo } from "@/types";

export const company: CompanyInfo = {
  name: "Durga Printing Press",
  legalName: "Durga Printing Press",
  tagline: "Quality Printing. On Time.",
  established: 2015,
  gstNumber: "09AAPFD2115E1ZO",
  gstYear: 2018,
  legalStatus: "Partnership",
  banker: "Kotak Mahindra Bank",
  natureOfBusiness: [
    "Service Provider",
    "Works Contract",
    "Retail",
    "Supplier of Services",
    "Wholesale",
  ],
  location: {
    city: "Greater Noida",
    district: "Gautam Buddha Nagar",
    state: "Uttar Pradesh",
    country: "India",
    streetAddress: "G10, Site C, Block G, UPSIDC Site C, Surajpur",
    postalCode: "201306",
    fullAddress: "G10, Site C, Block G, UPSIDC Site C, Surajpur, Greater Noida, Uttar Pradesh 201306",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Durga+Printing+Press,+G10,+Site+C,+Block+G,+UPSIDC+Site+C,+Surajpur,+Greater+Noida,+Uttar+Pradesh+201306",
    mapsEmbedUrl: "https://www.google.com/maps?q=Durga+Printing+Press,+G10,+Site+C,+Block+G,+UPSIDC+Site+C,+Surajpur,+Greater+Noida,+Uttar+Pradesh+201306&output=embed",
  },
  contact: {
    // Primary number: used for header, call buttons and WhatsApp.
    phone: "+91 99992 15866",
    phoneHref: "tel:+919999215866",
    whatsappNumber: "919999215866",
    // All numbers, listed on the Contact page and footer.
    phones: [
      { display: "+91 99992 15866", href: "tel:+919999215866" },
      { display: "+91 98212 32396", href: "tel:+919821232396" },
      { display: "+91 97110 50192", href: "tel:+919711050192" },
    ],
    email: "info@durgaprintingpress.in",
    indiamartUrl: "https://www.indiamart.com/durgaprinting-press/aboutus.html",
    responsePromise: "We respond to all print enquiries within 2 business hours.",
  },
  strengths: [
    "Real-time expert assistance",
    "Client-focused and prompt",
    "Speedy delivery",
  ],
  aboutSummary:
    "Established in 2015, Durga Printing Press is a trusted printing and job-work service provider in Greater Noida, Gautam Buddha Nagar, Uttar Pradesh.",
  aboutExtended: [
    "Operating as a registered Partnership firm (GST registered since 2018, GSTIN: 09AAPFD2115E1ZO), we serve commercial, retail, wholesale, and institutional clients across Greater Noida and the NCR region.",
    "Our work spans sheet-fed offset printing, short-run digital printing, custom packaging boxes, die-cut label stickers, calendars, brochures, and bulk pamphlets—handled with attention to paper stock, colour consistency, and on-time dispatch.",
  ],
};
