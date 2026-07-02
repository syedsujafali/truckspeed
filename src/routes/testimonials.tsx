import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { PageHero } from "@/components/site/PageHero";
import { CTASection } from "@/components/site/CTASection";
import { Star } from "lucide-react";

const STORIES = [
  { quote: "They rebuilt our service van program from the drawer up. Downtime is down, our techs are faster, and every unit rolls off identical.", name: "Marcus Reilly", role: "Fleet Director", org: "Basin Utility Services", metric: "31% downtime reduction across 42 vehicles" },
  { quote: "Truck & Speed doesn't ship parts. They ship a plan. Our launch campaign hit every distributor with the same story, on time.", name: "Jenna Alvarado", role: "VP Marketing", org: "Aeon Industrial Group", metric: "18-city launch delivered under budget" },
  { quote: "We had a two-week window to build out fifteen work trucks before a contract start. They delivered on day thirteen.", name: "David Chen", role: "Operations Manager", org: "Ridgeline Construction", metric: "15 units, 13 days, zero rework" },
  { quote: "The industrial photography made our catalog look like a Fortune 500 supplier. Distributors noticed. Sales noticed.", name: "Priya Nair", role: "Product Marketing", org: "Confidential OEM", metric: "42% catalog engagement lift" },
  { quote: "Their consulting team saw the fleet-utilization problem in a week that our internal team had been arguing about for a year.", name: "Tom Whitaker", role: "COO", org: "Sierra Line Services", metric: "$220K annual OpEx recovered" },
  { quote: "The best upfit shop I've worked with in two decades of fleet management. Full stop.", name: "Angela Ruiz", role: "Fleet Manager", org: "Cornerstone Public Utilities", metric: "5-year vendor relationship" },
];

export const Route = createFileRoute("/testimonials")({
  head: () => ({
    meta: [
      { title: "Testimonials — Truck & Speed" },
      { name: "description", content: "What fleet directors, operations leaders, and industrial marketers say about working with Truck & Speed." },
      { property: "og:title", content: "Testimonials" },
      { property: "og:url", content: "/testimonials" },
    ],
    links: [{ rel: "canonical", href: "/testimonials" }],
  }),
  component: Testimonials,
});

function Testimonials() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Client stories"
        title={<>The people who <span className="text-orange">measure</span> in uptime.</>}
        body="Fleet directors, operations leaders, and industrial marketers — in their own words."
        crumbs={[{ label: "Home", to: "/" }, { label: "Testimonials" }]}
      />

      <section className="section">
        <div className="container-x grid md:grid-cols-2 gap-6">
          {STORIES.map((t) => (
            <figure key={t.name} className="p-8 md:p-10 rounded-lg border border-border flex flex-col">
              <div className="flex gap-1 mb-6" aria-label="5 out of 5">
                {[0, 1, 2, 3, 4].map((i) => <Star key={i} className="h-4 w-4 fill-orange text-orange" />)}
              </div>
              <blockquote className="text-xl leading-relaxed mb-8 flex-1">"{t.quote}"</blockquote>
              <div className="pt-6 border-t border-border flex items-start justify-between gap-4">
                <figcaption>
                  <div className="font-display font-semibold text-lg">{t.name}</div>
                  <div className="text-sm text-muted-foreground">{t.role}, {t.org}</div>
                </figcaption>
                <div className="text-right shrink-0">
                  <div className="text-xs font-mono uppercase tracking-widest text-orange">Outcome</div>
                  <div className="text-sm font-medium mt-1 max-w-[180px]">{t.metric}</div>
                </div>
              </div>
            </figure>
          ))}
        </div>
      </section>

      <CTASection />
    </SiteLayout>
  );
}
