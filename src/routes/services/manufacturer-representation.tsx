import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { ServiceTemplate } from "@/components/site/ServiceTemplate";
import { SERVICE_CONTENT } from "@/data/services";

const c = SERVICE_CONTENT["manufacturer-representation"];
export const Route = createFileRoute("/services/manufacturer-representation")({
  head: () => ({
    meta: [
      { title: `${c.eyebrow} — Truck & Speed` },
      { name: "description", content: c.intro },
      { property: "og:title", content: `${c.eyebrow} — Truck & Speed` },
      { property: "og:description", content: c.intro },
      { property: "og:url", content: `/services/${c.slug}` },
    ],
    links: [{ rel: "canonical", href: `/services/${c.slug}` }],
  }),
  component: () => <SiteLayout><ServiceTemplate content={c} /></SiteLayout>,
});
