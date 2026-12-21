import type { APIRoute } from "astro";
import { releases } from "../changelog";
import { posts } from "../blog";

// The site's pages, listed by hand: Astro's sitemap integration is a dependency of its own.
// The changelog's are its releases', the blog's its posts'.
const pages = ["/", "/features/", "/download/", "/shows-its-work/", "/roots/", "/scene-referred/", "/community/", "/changelog/", "/blog/"];

export const GET: APIRoute = async ({ site }) => {
  const changelog = (await releases()).map((r) => `/changelog/${r.version}/`);
  const blog = (await posts()).map((p) => `/blog/${p.id}/`);
  const urls = [...pages, ...changelog, ...blog].map((p) => `  <url><loc>${new URL(p, site).href}</loc></url>`).join("\n");
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(body, { headers: { "Content-Type": "application/xml" } });
};
