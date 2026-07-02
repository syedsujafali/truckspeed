import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { ServiceTemplate } from "@/components/site/ServiceTemplate";
import { SERVICE_CONTENT } from "@/data/services";

const c = SERVICE_CONTENT["truck-van-upfitting"];
export const Route = createFileRoute("/services/truck-van-upfitting")({
  head: () => ({
    meta: [
      { title: `${c.eyebrow} — Truck & Speed` },
      { name: "description", content: c.intro },
      { property: "og:title", content: `${c.eyebrow} — Truck & Speed` },
      { property: "og:description", content: c.intro },
      { property: "og:url", content: `/services/${c.slug}` },
    ],
    links: [{ rel: "canonical", href: `/services/${c.slug}` }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Service",
        name: c.eyebrow,
        provider: { "@type": "LocalBusiness", name: "Truck & Speed" },
        description: c.intro,
      }),
    }],
  }),
  component: () => <SiteLayout><ServiceTemplate content={c} /></SiteLayout>,
});
