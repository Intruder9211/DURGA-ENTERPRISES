import type {
  CategoryItem,
  ProductItem,
  IndustryItem,
  PortfolioItem,
  ProcessStage,
  FaqItem,
} from "@/types";

export const categories: CategoryItem[] = [
  {
    slug: "commercial-promotional",
    name: "Commercial & Promotional",
    description: "Calendars, brochures, catalogues, and bulk pamphlets for brand outreach.",
    image: "/assets/services/brochure-printing.webp",
  },
  {
    slug: "general-job-work",
    name: "General & Job-Work",
    description: "Sheet-fed offset printing, office stationery, bill books, and custom paper runs.",
    image: "/assets/services/printing-services.webp",
  },
  {
    slug: "labels-packaging",
    name: "Labels & Packaging",
    description: "Printed mono-cartons, corrugated boxes, and die-cut adhesive label stickers.",
    image: "/assets/services/packaging-box.webp",
  },
  {
    slug: "digital-quick-turnaround",
    name: "Digital & Quick-Turnaround",
    description: "On-demand short-run digital printing for urgent business requirements.",
    image: "/assets/services/digital-printing.webp",
  },
  {
    slug: "box-cup-manufacturing",
    name: "Box & Cup Manufacturing",
    description: "Custom boxes, corrugated shipping cartons, and disposable paper cups made to order.",
    image: "/assets/services/packaging-box.webp",
  },
];

export const products: ProductItem[] = [
  {
    slug: "wall-desk-calendars",
    name: "Wall & Desk Calendars",
    categorySlug: "commercial-promotional",
    categoryName: "Commercial & Promotional",
    serviceSlug: "calendar-printing-services",
    shortDesc: "Custom corporate wall and table calendars with wiro or tin-mounted binding.",
    description: "Full-colour offset and digital calendar printing tailored for businesses, schools, and institutions.",
    specifications: ["Custom sizes & sheet counts", "Wiro-O or tin-mounted binding", "4-colour CMYK printing"],
    image: "/assets/services/calendar-printing.webp",
    imageAlt: "Wall calendar printing",
  },
  {
    slug: "table-calendars",
    name: "Table Tent Calendars",
    categorySlug: "commercial-promotional",
    categoryName: "Commercial & Promotional",
    serviceSlug: "calendar-printing-services",
    shortDesc: "Compact desk calendars on sturdy board for office desks.",
    description: "Durable desk tent calendars with crisp typography and clean spiral binding.",
    specifications: ["Sturdy tent base", "Multi-month or single-sheet", "Custom branding"],
    image: "/assets/services/table-calendar.webp",
    imageAlt: "Table calendar printing",
  },
  {
    slug: "corrugated-packaging-boxes",
    name: "Corrugated & Mono-Carton Boxes",
    categorySlug: "labels-packaging",
    categoryName: "Labels & Packaging",
    serviceSlug: "packaging-box-printing-service",
    shortDesc: "Custom printed retail and transit packaging boxes.",
    description: "Printed corrugated boxes and mono-cartons with precision die-cutting and creasing.",
    specifications: ["Custom box dimensions", "Die-cut & pasted", "Matte or gloss finish"],
    image: "/assets/services/packaging-box.webp",
    imageAlt: "Corrugated box printing",
  },
  {
    slug: "pizza-food-boxes",
    name: "Food & Pizza Packaging Boxes",
    categorySlug: "labels-packaging",
    categoryName: "Labels & Packaging",
    serviceSlug: "packaging-box-printing-service",
    shortDesc: "Custom printed food-grade takeaway and pizza boxes.",
    description: "Cleanly printed, sturdy takeaway boxes tailored to restaurant and bakery branding.",
    specifications: ["Custom brand print", "Ventilated die-cut options", "Bulk supply"],
    image: "/assets/services/pizza-box.webp",
    imageAlt: "Pizza box printing",
  },
  {
    slug: "corporate-brochures",
    name: "Corporate Brochures & Catalogues",
    categorySlug: "commercial-promotional",
    categoryName: "Commercial & Promotional",
    serviceSlug: "brochure-printing-service",
    shortDesc: "Bi-fold, tri-fold, and multi-page saddle-stitched brochures.",
    description: "High-clarity brochures and product catalogues printed on coated art paper.",
    specifications: ["Bi-fold, tri-fold, or saddle-stitch", "Matte or gloss lamination", "CMYK offset"],
    image: "/assets/services/brochure-printing.webp",
    imageAlt: "Brochure printing",
  },
  {
    slug: "paper-pamphlets-flyers",
    name: "Paper Pamphlets & Flyers",
    categorySlug: "commercial-promotional",
    categoryName: "Commercial & Promotional",
    serviceSlug: "pamphlet-printing-service",
    shortDesc: "Economical bulk pamphlets and promotional handbills.",
    description: "Sharp, high-volume pamphlets for local distribution and retail campaigns.",
    specifications: ["A4, A5, and custom sizes", "Single or double-sided", "Bulk offset runs"],
    image: "/assets/services/pamphlet-printing.webp",
    imageAlt: "Pamphlet printing",
  },
];

export const industries: IndustryItem[] = [
  {
    slug: "manufacturing-industrial",
    name: "Manufacturing & Industrial",
    description: "Job-work forms, packaging cartons, barcode stickers, and product manuals.",
    needs: ["Corrugated & mono-carton boxes", "Barcode & SKU label stickers", "NCR bill books & challans"],
    relatedServices: ["corrugated-box-manufacturing", "box-manufacturing", "packaging-box-printing-service", "label-stickers-printing-services", "printing-services"],
    image: "/assets/client/offset-press.webp",
  },
  {
    slug: "retail-fmcg",
    name: "Retail & FMCG",
    description: "Product labels, promotional pamphlets, and retail shelf packaging.",
    needs: ["Die-cut product labels", "Promotional pamphlets", "Retail packaging boxes"],
    relatedServices: ["label-stickers-printing-services", "pamphlet-printing-service", "packaging-box-printing-service", "box-manufacturing", "paper-cup-manufacturing"],
    image: "/assets/services/pizza-box.webp",
  },
  {
    slug: "corporate-education",
    name: "Corporate & Institutions",
    description: "Annual calendars, company brochures, stationery, and certificates.",
    needs: ["Wall & desk calendars", "Company profile brochures", "Letterheads & digital prints"],
    relatedServices: ["calendar-printing-services", "brochure-printing-service", "digital-printing-service"],
    image: "/assets/services/calendar-printing.webp",
  },
];

export const portfolioItems: PortfolioItem[] = [
  {
    slug: "offset-press-production",
    title: "Sheet-Fed Offset Production",
    category: "Machinery",
    caption: "Commercial offset printing press in operation.",
    image: "/assets/client/offset-press.webp",
  },
  {
    slug: "multicolor-offset-press",
    title: "Multi-Colour Offset Press",
    category: "Machinery",
    caption: "Multi-colour sheet-fed printing for brochures and packaging.",
    image: "/assets/client/multicolor-press.webp",
  },
  {
    slug: "digital-print-station",
    title: "Digital Print Station",
    category: "Machinery",
    caption: "Quick-turnaround digital printing equipment.",
    image: "/assets/client/digital-printer.webp",
  },
  {
    slug: "packaging-box-samples",
    title: "Printed Packaging Cartons",
    category: "Packaging",
    caption: "Custom printed corrugated and mono-carton boxes.",
    image: "/assets/services/packaging-box.webp",
  },
  {
    slug: "brochure-catalogue-samples",
    title: "Brochures & Catalogues",
    category: "Commercial",
    caption: "Folded and bound corporate brochures.",
    image: "/assets/services/brochure-printing.webp",
  },
  {
    slug: "calendar-print-samples",
    title: "Wall & Desk Calendars",
    category: "Commercial",
    caption: "Custom printed corporate calendars.",
    image: "/assets/services/calendar-printing.webp",
  },
];

export const processStages: ProcessStage[] = [
  {
    step: 1,
    title: "Requirement Discussion",
    description: "Understanding your quantity, paper stock, size, and delivery timeline.",
  },
  {
    step: 2,
    title: "Artwork & Pre-Press",
    description: "Checking bleeds, margins, CMYK colour setup, and digital proof approval.",
  },
  {
    step: 3,
    title: "Plate Making & Press",
    description: "CTP plate burning and sheet-fed offset or digital production.",
  },
  {
    step: 4,
    title: "Finishing & Delivery",
    description: "Precision trimming, lamination, creasing, binding, and on-time dispatch.",
  },
];

export const faqs: FaqItem[] = [
  {
    question: "What file format should I send for offset printing?",
    answer:
      "Print-ready PDF, CorelDRAW (CDR), or Adobe Illustrator (AI) files in CMYK colour mode with 3mm bleed and outlined fonts work best.",
  },
  {
    question: "Do you handle both small urgent runs and bulk orders?",
    answer:
      "Yes. We use digital printing for short, urgent runs and sheet-fed offset printing for economical bulk quantities.",
  },
  {
    question: "Where is Durga Printing Press located?",
    answer:
      "We are located at G10, Site C, Block G, UPSIDC Site C, Surajpur, Greater Noida, Uttar Pradesh 201306, serving clients across Greater Noida and NCR.",
  },
  {
    question: "Are you GST registered?",
    answer:
      "Yes, Durga Printing Press is a GST-registered Partnership firm (GSTIN: 09AAPFD2115E1ZO, registered in 2018).",
  },
];
