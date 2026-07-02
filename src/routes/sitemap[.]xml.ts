import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";

const BASE_URL = "";

const PATHS = [
  "/",
  "/about",
  "/portfolio",
  "/industries",
  "/process",
  "/testimonials",
  "/contact",
  "/services/truck-van-upfitting",
  "/services/fleet-customization",
  "/services/commercial-accessories",
  "/services/manufacturer-representation",
  "/services/consulting-advisory",
  "/services/industrial-marketing",
  "/services/industrial-photography",
  "/services/commercial-videography",
  "/services/media-production",
];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const urls = PATHS.map(
          (p) => `  <url><loc>${BASE_URL}${p}</loc><changefreq>weekly</changefreq></url>`
        ).join("\n");
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`;
        return new Response(xml, {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});
