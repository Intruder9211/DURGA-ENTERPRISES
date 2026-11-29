import { categories, industries, products } from "@/data/catalog";
import { services } from "@/data/services";
import { SITE_URL } from "@/data/site";

export const dynamic = "force-static";

const staticPaths = [
  "", "about", "categories", "contact", "faq", "industries", "portfolio",
  "privacy-policy", "process", "products", "quality", "services", "sitemap",
  "terms-and-conditions",
];

export function GET() {
  const paths = [
    ...staticPaths,
    ...products.map((p) => `products/${p.slug}`),
    ...categories.map((c) => `categories/${c.slug}`),
    ...industries.map((i) => `industries/${i.slug}`),
    ...services.map((s) => `services/${s.slug}`),
  ];
  const urls = paths
    .map((p) => `  <url><loc>${SITE_URL}/${p ? `${p}/` : ""}</loc></url>`)
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml" } });
}
