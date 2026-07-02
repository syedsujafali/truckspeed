import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { PageHero } from "@/components/site/PageHero";
import { CTASection } from "@/components/site/CTASection";

const STEPS = [
  { n: "01", t: "Discovery Call", d: "1–2 days", b: "A 30-minute conversation about your operation, your fleet, and the outcomes you sell. No pitch — a scoping call." },
  { n: "02", t: "On-site Audit", d: "1 day", b: "We visit your yard or ride along with a crew. We photograph, measure, and interview the people who use the vehicles." },
  { n: "03", t: "Program Design", d: "3–7 days", b: "CAD layouts, part lists, wiring diagrams, and a fixed-scope proposal. You approve before anything is ordered." },
  { n: "04", t: "Parts & Scheduling", d: "1–3 weeks", b: "We source manufacturer product, stage it in-shop, and lock a delivery calendar aligned to your rollout." },
  { n: "05", t: "Fabrication & Install", d: "5–15 days", b: "Every vehicle is built to the same spec sheet in the same bay. Photo QC checkpoints at three stages." },
  { n: "06", t: "Wiring & Systems", d: "2–4 days", b: "Power, lighting, telematics, and mounted equipment wired to spec. Load-tested and documented." },
  { n: "07", t: "QC & Driver Walkthrough", d: "1 day per unit", b: "Full function test, photo-documented handover, and driver walkthrough. You get the paperwork on delivery." },
  { n: "08", t: "Post-Delivery Support", d: "Lifetime", b: "Warranty registration, service documentation, and a direct line for the life of the vehicle." },
];

export const Route = createFileRoute("/process")({
  head: () => ({
    meta: [
      { title: "Our Process — Truck & Speed" },
      { name: "description", content: "From discovery to delivery — how Truck & Speed engineers commercial upfit programs from a single vehicle to national fleet rollouts." },
      { property: "og:title", content: "Our Process" },
      { property: "og:url", content: "/process" },
    ],
    links: [{ rel: "canonical", href: "/process" }],
  }),
  component: Process,
});

function Process() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Our process"
        title={<>Eight stages. <span className="text-orange">Zero</span> surprises.</>}
        body="Whether you're bringing one van or one hundred, every project moves through the same defined pipeline. This is what protects your uptime."
        crumbs={[{ label: "Home", to: "/" }, { label: "Process" }]}
      />

      <section className="section">
        <div className="container-x">
          <ol className="relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border" aria-hidden />
            {STEPS.map((s, i) => (
              <li key={s.n} className={`relative pl-14 md:pl-0 pb-16 last:pb-0 md:grid md:grid-cols-2 md:gap-16 ${i % 2 === 0 ? "" : "md:[direction:rtl]"}`}>
                <div className="absolute left-0 md:left-1/2 top-0 -translate-x-1/2 h-8 w-8 rounded-full bg-orange text-white font-mono text-xs inline-flex items-center justify-center font-bold ring-8 ring-background z-10">
                  {i + 1}
                </div>
                <div className={`md:[direction:ltr] ${i % 2 === 0 ? "md:pr-16 md:text-right" : "md:pl-16"}`}>
                  <div className="number-marker mb-3">{s.n} · {s.d}</div>
                  <h3 className="font-display text-3xl mb-4">{s.t}</h3>
                  <p className="text-muted-foreground leading-relaxed">{s.b}</p>
                </div>
                <div />
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section bg-navy text-white">
        <div className="container-x grid md:grid-cols-3 gap-8 text-center">
          {[
            { v: "48hr", l: "Quote turnaround" },
            { v: "98%", l: "On-time delivery" },
            { v: "0", l: "Change-order surprises" },
          ].map((s) => (
            <div key={s.l}>
              <div className="font-display text-6xl text-orange">{s.v}</div>
              <div className="mt-3 text-sm font-mono uppercase tracking-widest text-white/60">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      <CTASection />
    </SiteLayout>
  );
}
