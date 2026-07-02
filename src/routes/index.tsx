import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { CTASection } from "@/components/site/CTASection";
import { ArrowUpRight, ArrowRight, Play, Wrench, Truck, Factory, ChevronRight, Star, Plus, Minus } from "lucide-react";
import { useState } from "react";
import { SERVICES, INDUSTRIES } from "@/components/site/nav-data";
import heroImg from "@/assets/hero-upfitting.jpg";
import fleetImg from "@/assets/fleet-aerial.jpg";
import interiorImg from "@/assets/truck-interior.jpg";
import fabricationImg from "@/assets/fabrication.jpg";
import utilityImg from "@/assets/utility-truck.jpg";
import videoImg from "@/assets/videography.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Truck & Speed — Commercial Truck & Van Upfitting" },
      { name: "description", content: "Precision truck & van upfitting, fleet customization, and industrial media for commercial operators. Based in St. George, Utah." },
      { property: "og:title", content: "Truck & Speed — Commercial Truck & Van Upfitting" },
      { property: "og:description", content: "Precision upfitting, fleet customization, and industrial media production for commercial fleets." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        name: "Truck & Speed",
        image: "https://truckandspeed.com/og.jpg",
        telephone: "+1-435-414-1778",
        address: {
          "@type": "PostalAddress",
          streetAddress: "1141 E 540 N #1",
          addressLocality: "St. George",
          addressRegion: "UT",
          postalCode: "84770",
          addressCountry: "US",
        },
        priceRange: "$$$",
      }),
    }],
  }),
  component: Home,
});

const CLIENT_TAGS = ["Ford", "Ram", "GMC", "Chevrolet", "Isuzu", "Freightliner", "Peterbilt", "Kenworth", "Mercedes-Benz", "Nissan"];

const FEATURED = [
  { title: "Municipal Fleet Refit", client: "St. George Public Works", tag: "Fleet Customization", image: fleetImg },
  { title: "Fiber Crew Mobile Command", client: "Regional Telecom Operator", tag: "Van Upfitting", image: interiorImg },
  { title: "Fabrication for OEM Launch", client: "Confidential Manufacturer", tag: "Industrial Media", image: fabricationImg },
];

const TESTIMONIALS = [
  { quote: "They rebuilt our service van program from the drawer up. Downtime is down, our techs are faster, and every unit rolls off identical.", name: "Marcus Reilly", role: "Fleet Director", org: "Basin Utility Services" },
  { quote: "Truck & Speed doesn't ship parts. They ship a plan. Our launch campaign hit every distributor with the same story, on time.", name: "Jenna Alvarado", role: "VP Marketing", org: "Aeon Industrial Group" },
  { quote: "We had a two-week window to build out fifteen work trucks before a contract start. They delivered on day thirteen.", name: "David Chen", role: "Operations Manager", org: "Ridgeline Construction" },
];

const FAQ = [
  { q: "How long does a typical van upfit take?", a: "Most single-vehicle upfits ship in 5–10 business days from parts-on-hand. Fleet programs are scheduled around your rollout dates and staged accordingly." },
  { q: "Do you work with OEMs and manufacturers directly?", a: "Yes. We represent select equipment manufacturers regionally and consult on go-to-market and product launches for industrial brands." },
  { q: "Can Truck & Speed produce the media for our launch?", a: "We run a full industrial photography and commercial video studio in-house. Everything from spec-shots to broadcast-grade product films." },
  { q: "Where is your facility?", a: "Our shop and studio are located in St. George, Utah. We serve clients across the Intermountain West and coordinate national fleet programs." },
];

function Home() {
  return (
    <SiteLayout>
      <Hero />
      <Marquee />
      <ServicesGrid />
      <ProcessOverview />
      <FeaturedWork />
      <Numbers />
      <IndustriesSection />
      <Testimonials />
      <FAQPreview />
      <CTASection />
    </SiteLayout>
  );
}

function Hero() {
  return (
    <section className="relative -mt-20 min-h-[100dvh] flex items-end bg-navy text-white overflow-hidden">
      <img
        src={heroImg}
        alt="Service van being upfitted in the Truck & Speed workshop"
        className="absolute inset-0 h-full w-full object-cover opacity-60"
        fetchPriority="high"
        width={1920}
        height={1280}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/70 to-navy/30" aria-hidden />
      <div className="absolute inset-0 grid-lines opacity-20 pointer-events-none" aria-hidden />

      <div className="container-x relative pb-16 md:pb-24 pt-40">
        <div className="grid lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-8">
            <div className="eyebrow-light mb-8 fade-in">
              <span className="h-2 w-2 rounded-full bg-orange pulse-dot" />
              Commercial Upfit Studio · Est. 2018
            </div>
            <h1 className="h-display text-white reveal">
              Built for the trades that <span className="text-orange">move</span> the country.
            </h1>
            <p className="mt-8 text-white/80 text-lg md:text-xl max-w-2xl leading-relaxed reveal-delay-1">
              Truck & Speed is a full-service upfitting and fleet customization shop. We turn stock trucks and vans into
              precision work platforms — engineered around your crews, your trades, and the outcomes you sell.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4 reveal-delay-2">
              <Link to="/contact" className="btn-primary text-base">
                Request a build quote <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/portfolio" className="btn-ghost text-base">
                <Play className="h-4 w-4" /> See the work
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4 lg:pl-8 lg:border-l border-white/10 reveal-delay-3">
            <div className="grid grid-cols-2 gap-6">
              <Stat label="Vehicles upfit" value="1,200+" />
              <Stat label="Fleet clients" value="80+" />
              <Stat label="States served" value="14" />
              <Stat label="On-time delivery" value="98%" />
            </div>
          </div>
        </div>

        <div className="mt-20 flex items-center gap-3 text-xs font-mono uppercase tracking-widest text-white/50">
          <div className="h-px w-12 bg-white/30" />
          Scroll to explore
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="font-display text-3xl md:text-4xl text-white">{value}</div>
      <div className="mt-2 text-xs font-mono uppercase tracking-widest text-white/50">{label}</div>
    </div>
  );
}

function Marquee() {
  return (
    <section className="py-10 border-y border-border bg-surface-2 overflow-hidden" aria-label="Chassis platforms we upfit">
      <div className="flex gap-16 marquee whitespace-nowrap">
        {[...CLIENT_TAGS, ...CLIENT_TAGS].map((t, i) => (
          <div key={i} className="font-display text-2xl md:text-3xl font-semibold text-slate/60 shrink-0">
            {t}
          </div>
        ))}
      </div>
    </section>
  );
}

function ServicesGrid() {
  const feature = [
    { title: "Truck & Van Upfitting", desc: "Ground-up trade-specific builds. Shelving, drawers, ladder racks, power, and mounted equipment.", path: "/services/truck-van-upfitting", icon: Wrench, tag: "01" },
    { title: "Fleet Vehicle Customization", desc: "Standardized programs that turn twenty units into one repeatable spec. Scale without drift.", path: "/services/fleet-customization", icon: Truck, tag: "02" },
    { title: "Commercial Vehicle Accessories", desc: "Curated hardware from the manufacturers we trust. Sourced, installed, warrantied.", path: "/services/commercial-accessories", icon: Factory, tag: "03" },
  ];
  const support = SERVICES.slice(3);
  return (
    <section className="section">
      <div className="container-x">
        <div className="grid lg:grid-cols-12 gap-10 mb-16">
          <div className="lg:col-span-5">
            <div className="eyebrow mb-4">What we do</div>
            <h2 className="h-section">A full upfit shop, wrapped in an industrial studio.</h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="text-lg text-muted-foreground leading-relaxed">
              Upfitting and fleet customization drive our shop. Everything else — accessories, manufacturer
              representation, consulting, marketing, and media — exists to support the operators, distributors,
              and manufacturers we serve.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-6">
          {feature.map(({ title, desc, path, icon: Icon, tag }) => (
            <Link key={path} to={path} className="group relative p-8 rounded-lg bg-charcoal text-white overflow-hidden border border-white/5 hover:border-orange transition-all">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-orange/10 blur-3xl group-hover:bg-orange/25 transition-all" aria-hidden />
              <div className="relative">
                <div className="flex items-start justify-between mb-16">
                  <span className="number-marker">{tag} / Core</span>
                  <ArrowUpRight className="h-5 w-5 text-white/40 group-hover:text-orange group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
                <Icon className="h-8 w-8 text-orange mb-6" />
                <div className="font-display text-2xl mb-3">{title}</div>
                <p className="text-white/70 text-sm leading-relaxed">{desc}</p>
              </div>
            </Link>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {support.map((s, i) => (
            <Link key={s.path} to={s.path} className="group flex items-center justify-between p-6 rounded-lg border border-border hover:border-orange transition-colors">
              <div>
                <div className="number-marker mb-2">{String(i + 4).padStart(2, "0")} / Support</div>
                <div className="font-display text-lg font-semibold">{s.title}</div>
              </div>
              <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-orange group-hover:translate-x-1 transition-transform" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProcessOverview() {
  const steps = [
    { s: "01", t: "Discover", b: "We ride along with your crews, audit your current fleet, and map the outcomes you sell." },
    { s: "02", t: "Design", b: "CAD-driven layouts and spec sheets. Every drawer, mount, and inch of wiring is drawn before we cut." },
    { s: "03", t: "Build", b: "In-house fabrication, wiring, upholstery, and install by trades who own their work." },
    { s: "04", t: "Deploy", b: "QC checklist, walkthrough with the driver, and post-delivery service documentation." },
  ];
  return (
    <section className="section bg-navy text-white relative overflow-hidden">
      <div className="absolute inset-0 grid-lines opacity-20" aria-hidden />
      <div className="container-x relative">
        <div className="grid lg:grid-cols-12 gap-10 mb-16 items-end">
          <div className="lg:col-span-7">
            <div className="eyebrow-light mb-4">Process</div>
            <h2 className="h-section text-white">Four stages. Zero surprises.</h2>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="text-white/70">
              A defined pipeline is how we protect your uptime. Every project moves through the same four gates —
              scaled from a single van to a hundred-unit rollout.
            </p>
          </div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => (
            <div key={step.s} className="p-6 rounded-lg border border-white/10 bg-white/5">
              <div className="number-marker mb-6">{step.s}</div>
              <div className="font-display text-2xl mb-3">{step.t}</div>
              <p className="text-white/70 text-sm leading-relaxed">{step.b}</p>
            </div>
          ))}
        </div>
        <div className="mt-10">
          <Link to="/process" className="inline-flex items-center gap-2 text-orange hover:text-white font-mono text-sm uppercase tracking-widest link-underline">
            See the full workflow <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function FeaturedWork() {
  return (
    <section className="section">
      <div className="container-x">
        <div className="flex items-end justify-between mb-12 gap-6 flex-wrap">
          <div>
            <div className="eyebrow mb-4">Selected work</div>
            <h2 className="h-section max-w-2xl">Vehicles you can measure by uptime, not by chrome.</h2>
          </div>
          <Link to="/portfolio" className="btn-outline">View portfolio <ArrowUpRight className="h-4 w-4" /></Link>
        </div>
        <div className="grid lg:grid-cols-3 gap-6">
          {FEATURED.map((p, i) => (
            <Link key={p.title} to="/portfolio" className={`group relative overflow-hidden rounded-lg bg-muted ${i === 0 ? "lg:col-span-2 lg:row-span-2" : ""}`}>
              <div className={`relative ${i === 0 ? "aspect-[16/10]" : "aspect-[4/3]"} overflow-hidden`}>
                <img src={p.image} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/30 to-transparent" aria-hidden />
                <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 text-white">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-mono uppercase tracking-widest text-cyan">{p.tag}</span>
                    <span className="text-white/40">·</span>
                    <span className="text-xs text-white/70">{p.client}</span>
                  </div>
                  <div className="font-display text-xl md:text-2xl group-hover:text-orange transition-colors">{p.title}</div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Numbers() {
  return (
    <section className="py-24 bg-charcoal text-white">
      <div className="container-x">
        <div className="grid md:grid-cols-4 gap-8 md:divide-x divide-white/10">
          {[
            { v: "1,200+", l: "Vehicles delivered" },
            { v: "$18M", l: "Fleet value serviced" },
            { v: "48hr", l: "Quote turnaround" },
            { v: "12 yrs", l: "Trade experience" },
          ].map((s, i) => (
            <div key={s.l} className={`${i > 0 ? "md:pl-8" : ""}`}>
              <div className="font-display text-5xl md:text-6xl text-orange">{s.v}</div>
              <div className="mt-3 text-sm font-mono uppercase tracking-widest text-white/60">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function IndustriesSection() {
  return (
    <section className="section">
      <div className="container-x">
        <div className="grid lg:grid-cols-12 gap-10 items-end mb-12">
          <div className="lg:col-span-6">
            <div className="eyebrow mb-4">Industries</div>
            <h2 className="h-section">The trades we build for.</h2>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="text-muted-foreground">
              Every industry ships with its own compliance, its own tools, and its own definition of a bad day.
              We build for the specifics.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {INDUSTRIES.map((ind, i) => (
            <div key={ind.name} className="group p-6 rounded-lg border border-border hover:bg-navy hover:text-white hover:border-navy transition-all cursor-default">
              <div className="number-marker mb-3 group-hover:text-orange">{String(i + 1).padStart(2, "0")}</div>
              <div className="font-display text-lg font-semibold">{ind.name}</div>
            </div>
          ))}
        </div>
        <div className="mt-10">
          <Link to="/industries" className="btn-outline">All industries <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="section bg-surface-2 border-y border-border">
      <div className="container-x">
        <div className="eyebrow mb-4">Testimonials</div>
        <h2 className="h-section mb-16 max-w-2xl">Trusted by fleet directors, operations managers, and manufacturers.</h2>
        <div className="grid lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <figure key={t.name} className="p-8 rounded-lg bg-white border border-border flex flex-col">
              <div className="flex gap-1 mb-6" aria-label="5 out of 5">
                {[0, 1, 2, 3, 4].map((i) => <Star key={i} className="h-4 w-4 fill-orange text-orange" />)}
              </div>
              <blockquote className="text-lg leading-relaxed mb-8 flex-1">"{t.quote}"</blockquote>
              <figcaption className="pt-6 border-t border-border">
                <div className="font-display font-semibold">{t.name}</div>
                <div className="text-sm text-muted-foreground">{t.role}, {t.org}</div>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-10">
          <Link to="/testimonials" className="btn-outline">Read more stories <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </div>
    </section>
  );
}

function FAQPreview() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="section">
      <div className="container-x grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4">
          <div className="eyebrow mb-4">Questions</div>
          <h2 className="h-section mb-6">Straight answers.</h2>
          <p className="text-muted-foreground mb-6">We're an operations shop. If it isn't clear, ask.</p>
          <a href="tel:4354141778" className="btn-outline">Call 435.414.1778</a>
        </div>
        <div className="lg:col-span-8 divide-y divide-border border-y border-border">
          {FAQ.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className="py-6">
                <button onClick={() => setOpen(isOpen ? null : i)} className="w-full flex items-start justify-between gap-6 text-left group" aria-expanded={isOpen}>
                  <span className="font-display text-lg font-semibold group-hover:text-orange transition-colors">{item.q}</span>
                  <span className="mt-1 h-8 w-8 rounded-full border border-border inline-flex items-center justify-center shrink-0">
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>
                {isOpen && <p className="mt-4 text-muted-foreground leading-relaxed max-w-2xl">{item.a}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// Suppress unused import warnings
void utilityImg; void videoImg;
