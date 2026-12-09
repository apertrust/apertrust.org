import type { APIRoute } from "astro";

// The site's pages, listed by hand: Astro's sitemap integration is a dependency of its own.
const pages = ["/", "/download/", "/shows-its-work/", "/roots/", "/scene-referred/", "/faq/"];

export const GET: APIRoute = ({ site }) => {
  const urls = pages.map((p) => `  <url><loc>${new URL(p, site).href}</loc></url>`).join("\n");
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(body, { headers: { "Content-Type": "application/xml" } });
};
