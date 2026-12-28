import { PRODUCTS } from "~/data/projects";

export function loader() {
  const base = "https://iyidobi.com";
  const urls = [
    "/",
    "/work",
    ...PRODUCTS.map((p) => `/work/${p.slug}`),
    "/writing",
    "/writing/amoled-dsc-forensics",
    "/reading",
    "/contact",
    "/privacy",
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${base}${u}</loc>
    <changefreq>${u === "/" || u === "/work" ? "weekly" : "monthly"}</changefreq>
  </url>`
  )
  .join("\n")}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
