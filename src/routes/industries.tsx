import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { PageHero } from "@/components/site/PageHero";
import { CTASection } from "@/components/site/CTASection";
import { INDUSTRIES } from "@/components/site/nav-data";

export const Route = createFileRoute("/industries")({
  head: () => ({
    meta: [
      { title: "Industries Served — Truck & Speed" },
      { name: "description", content: "Truck & Speed upfits and customizes commercial vehicles for construction, utilities, government, telecom, energy, and commercial fleets." },
      { property: "og:title", content: "Industries Served" },
      { property: "og:url", content: "/industries" },
    ],
    links: [{ rel: "canonical", href: "/industries" }],
  }),
  component: Industries,
});

function Industries() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Industries served"
        title={<>Every trade has its own <span className="text-orange">definition</span> of a bad day.</>}
        body="We build for the specifics — the compliance, the tools, the terrain, and the timeline your industry actually runs."
        crumbs={[{ label: "Home", to: "/" }, { label: "Industries" }]}
      />

      <section className="section">
        <div className="container-x">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INDUSTRIES.map((ind, i) => (
              <article key={ind.name} className="group p-8 rounded-lg border border-border hover:border-navy hover:bg-navy hover:text-white transition-all">
                <div className="flex items-start justify-between mb-8">
                  <span className="number-marker group-hover:text-orange">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground group-hover:text-white/50">Sector</span>
                </div>
                <h2 className="font-display text-2xl mb-3">{ind.name}</h2>
                <p className="text-sm text-muted-foreground group-hover:text-white/70 leading-relaxed">{ind.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTASection eyebrow="Don't see yours?" title="If it rolls, hauls, or answers a service call — we can build for it." body="Tell us what you run and we'll tell you the shortest path to a fleet program that scales." />
    </SiteLayout>
  );
}
