import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { PageHero } from "@/components/site/PageHero";
import { CTASection } from "@/components/site/CTASection";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import fleetImg from "@/assets/fleet-aerial.jpg";
import interiorImg from "@/assets/truck-interior.jpg";
import fabImg from "@/assets/fabrication.jpg";
import utilityImg from "@/assets/utility-truck.jpg";
import videoImg from "@/assets/videography.jpg";
import heroImg from "@/assets/hero-upfitting.jpg";

const FILTERS = ["All", "Truck Upfitting", "Fleet Builds", "Accessories", "Manufacturing", "Photography", "Video Production", "Case Studies"] as const;

const PROJECTS = [
  { title: "Municipal Public Works Program", client: "St. George Public Works", tag: "Fleet Builds", image: fleetImg, size: "lg" },
  { title: "Fiber Crew Mobile Command", client: "Regional Telecom Operator", tag: "Truck Upfitting", image: interiorImg, size: "md" },
  { title: "OEM Launch Fabrication", client: "Confidential Manufacturer", tag: "Manufacturing", image: fabImg, size: "md" },
  { title: "Utility Bucket Refit — 12 units", client: "Basin Utility Services", tag: "Fleet Builds", image: utilityImg, size: "md" },
  { title: "Precision Sprinter Upfit", client: "Ridgeline Construction", tag: "Truck Upfitting", image: heroImg, size: "lg" },
  { title: "Product Launch Film Series", client: "Aeon Industrial Group", tag: "Video Production", image: videoImg, size: "md" },
  { title: "Drawer System Product Line", client: "Precision Fleet Partners", tag: "Accessories", image: interiorImg, size: "md" },
  { title: "Manufacturer Catalog Shoot", client: "Confidential OEM", tag: "Photography", image: fabImg, size: "md" },
  { title: "Cross-country Sales Enablement", client: "Aeon Industrial Group", tag: "Case Studies", image: videoImg, size: "md" },
];

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio — Truck & Speed" },
      { name: "description", content: "Selected upfitting, fleet build, accessory, manufacturing, and industrial media projects by Truck & Speed." },
      { property: "og:title", content: "Portfolio — Truck & Speed" },
      { property: "og:url", content: "/portfolio" },
    ],
    links: [{ rel: "canonical", href: "/portfolio" }],
  }),
  component: Portfolio,
});

function Portfolio() {
  const [active, setActive] = useState<(typeof FILTERS)[number]>("All");
  const shown = active === "All" ? PROJECTS : PROJECTS.filter((p) => p.tag === active);
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Selected work"
        title={<>Real vehicles. Real crews. <span className="text-orange">Real</span> uptime.</>}
        body="A cross section of upfits, fleet programs, accessories, and industrial media projects delivered by the Truck & Speed studio."
        crumbs={[{ label: "Home", to: "/" }, { label: "Portfolio" }]}
      />

      <section className="py-12 border-b border-border sticky top-20 bg-background/90 backdrop-blur-md z-30">
        <div className="container-x flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
                active === f ? "bg-navy text-white border-navy" : "border-border hover:border-navy"
              }`}
              aria-pressed={active === f}
            >
              {f}
            </button>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {shown.map((p, i) => (
              <Link
                key={p.title + i}
                to="/contact"
                className={`group relative overflow-hidden rounded-lg bg-muted ${
                  p.size === "lg" ? "md:col-span-2 lg:col-span-2" : ""
                }`}
              >
                <div className={`relative overflow-hidden ${p.size === "lg" ? "aspect-[16/10]" : "aspect-[4/3]"}`}>
                  <img src={p.image} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/30 to-transparent" aria-hidden />
                  <div className="absolute top-6 right-6 h-10 w-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 inline-flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowUpRight className="h-4 w-4" />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 text-white">
                    <div className="flex items-center gap-2 mb-2 text-xs font-mono uppercase tracking-widest text-cyan">{p.tag}</div>
                    <div className="font-display text-xl md:text-2xl mb-1 group-hover:text-orange transition-colors">{p.title}</div>
                    <div className="text-sm text-white/70">{p.client}</div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          {shown.length === 0 && (
            <div className="py-24 text-center text-muted-foreground">No projects in this filter yet.</div>
          )}
        </div>
      </section>

      <CTASection eyebrow="Your project next" title="Have a build in your queue? Let's scope it." body="Send the vehicles, the trade, and the timeline. We'll come back with a scoped proposal within one business day." />
    </SiteLayout>
  );
}
