import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { PageHero } from "@/components/site/PageHero";
import { CTASection } from "@/components/site/CTASection";
import fabImg from "@/assets/fabrication.jpg";
import fleetImg from "@/assets/fleet-aerial.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Truck & Speed" },
      { name: "description", content: "The story, values, and crew behind Truck & Speed's commercial upfit and fleet customization studio in St. George, Utah." },
      { property: "og:title", content: "About Truck & Speed" },
      { property: "og:description", content: "The crew behind the upfit shop and industrial studio." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

const VALUES = [
  { n: "01", t: "Trade-first", b: "Every layout begins with the crew who'll live in the vehicle. If it doesn't work on Tuesday morning, it isn't a build." },
  { n: "02", t: "Documented", b: "Spec sheets, wiring diagrams, and photo QC on every unit. You get the paperwork, not just the keys." },
  { n: "03", t: "Warrantable", b: "We install manufacturer product with manufacturer training. Everything we mount is backed and serviceable." },
  { n: "04", t: "Repeatable", b: "Fleet programs are engineered as programs — not twenty one-off vans that look almost the same." },
];

function About() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="About the studio"
        title={<>We build the vehicles the country's <span className="text-orange">operators</span> actually need.</>}
        body="Truck & Speed is a St. George, Utah upfitting and fleet customization studio serving contractors, utilities, telecom operators, agencies, and the manufacturers who supply them."
        crumbs={[{ label: "Home", to: "/" }, { label: "About" }]}
        meta={[
          { label: "Founded", value: "2018" },
          { label: "Facility", value: "St. George, UT" },
          { label: "Team", value: "22 trades" },
          { label: "Shop area", value: "14,000 sqft" },
        ]}
      />

      <section className="section">
        <div className="container-x grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <div className="eyebrow mb-4">Origin</div>
            <h2 className="h-section mb-6">Started in a bay. Grown into a program.</h2>
          </div>
          <div className="lg:col-span-7 space-y-6 text-lg text-muted-foreground leading-relaxed">
            <p>
              Truck & Speed opened in 2018 with a single lift, a fabrication table, and a stubborn belief that
              commercial vehicles were being sold as products when they should have been engineered as tools.
              We started by rebuilding one van at a time for local contractors.
            </p>
            <p>
              Six years and more than a thousand vehicles later, we're a full commercial upfit studio with in-house
              fabrication, wiring, and an industrial media team that documents the work for the manufacturers we
              represent. We still measure success by whether the driver's day is easier on Tuesday morning.
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-navy text-white">
        <div className="container-x">
          <div className="eyebrow-light mb-4">Values</div>
          <h2 className="h-section text-white mb-16 max-w-2xl">Four principles that show up on every invoice.</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((v) => (
              <div key={v.n} className="p-6 rounded-lg border border-white/10 bg-white/5">
                <div className="number-marker mb-6">{v.n}</div>
                <div className="font-display text-xl mb-3">{v.t}</div>
                <p className="text-white/70 text-sm leading-relaxed">{v.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid lg:grid-cols-2 gap-8 items-center">
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
            <img src={fabImg} alt="Fabrication in the Truck & Speed workshop" loading="lazy" className="h-full w-full object-cover" />
          </div>
          <div>
            <div className="eyebrow mb-4">Facility</div>
            <h2 className="h-section mb-6">Two bays, one studio, and a fabrication floor.</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Our 14,000-square-foot shop in St. George runs six lifts, a dedicated wiring station, an upholstery bench,
              a machining corner, and an adjoining media studio for product photography and video production.
            </p>
            <ul className="space-y-3">
              {[
                "MIG, TIG, and structural welding",
                "12V and DC/AC power systems, inverters, dual battery",
                "Ladder rack, drawer, and shelving fabrication",
                "Two-tone paint booth for accessories",
                "Media studio with cinema camera package",
              ].map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm"><span className="mt-1 h-1.5 w-1.5 rounded-full bg-orange" />{f}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section bg-surface-2 border-y border-border">
        <div className="container-x grid lg:grid-cols-2 gap-8 items-center">
          <div className="order-2 lg:order-1">
            <div className="eyebrow mb-4">Reach</div>
            <h2 className="h-section mb-6">National programs. Regional service.</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Our shop serves the Intermountain West directly and coordinates national fleet programs with a network
              of trusted installer partners. If your vehicles work in North America, we can build a program that reaches them.
            </p>
            <Link to="/contact" className="btn-outline">Talk about coverage →</Link>
          </div>
          <div className="order-1 lg:order-2 relative aspect-[4/3] overflow-hidden rounded-lg">
            <img src={fleetImg} alt="Fleet vehicles staged outside the facility" loading="lazy" className="h-full w-full object-cover" />
          </div>
        </div>
      </section>

      <CTASection eyebrow="Working with us" title="If your fleet is a line item, we're the wrong shop." body="If your fleet is how you deliver the promise — let's build together." />
    </SiteLayout>
  );
}
