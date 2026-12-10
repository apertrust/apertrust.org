// @ts-check
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://apertrust.org",
  // The FAQ became part of the community page.
  redirects: { "/faq/": "/community/#faq" },
});
