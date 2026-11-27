import type { APIRoute } from "astro";
import { pens } from "../data/pens";

export const GET: APIRoute = ({ site, url }) => {
  const baseUrl = (site ? site.toString() : url.origin).replace(/\/$/, "");
  const lastmod = new Date().toISOString().split("T")[0];

  const staticPages = [
    { path: "/", changefreq: "weekly", priority: "1.0" },
    { path: "/catalogo", changefreq: "weekly", priority: "0.9" },
  ];

  const productPages = pens.map((pen) => ({
    path: `/produtos/${pen.slug}`,
    changefreq: "weekly",
    priority: "0.8",
  }));

  const allPages = [...staticPages, ...productPages];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allPages
  .map(
    (page) => `  <url>
    <loc>${baseUrl}${page.path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
};

