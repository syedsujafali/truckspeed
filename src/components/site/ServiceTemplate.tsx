import { Link } from "@tanstack/react-router";
import { PageHero } from "./PageHero";
import { CTASection } from "./CTASection";
import { Check, ArrowUpRight, Plus, Minus } from "lucide-react";
import { useState } from "react";
import { SERVICES } from "./nav-data";

export type ServiceContent = {
  slug: string;
  eyebrow: string;
  title: string;
  intro: string;
  image: string;
  overview: string;
  benefits: { title: string; body: string }[];
  process: { step: string; title: string; body: string }[];
  deliverables: string[];
  faq: { q: string; a: string }[];
  meta: { label: string; value: string }[];
};

export function ServiceTemplate({ content }: { content: ServiceContent }) {
  const [open, setOpen] = useState<number | null>(0);
  const related = SERVICES.filter((s) => !s.path.endsWith(content.slug)).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={content.eyebrow}
        title={content.title}
        body={content.intro}
        crumbs={[{ label: "Home", to: "/" }, { label: "Services" }, { label: content.eyebrow }]}
        meta={content.meta}
      />

      <section className="section">
        <div className="container-x grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-muted">
              <img src={content.image} alt="" loading="lazy" className="h-full w-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-navy via-navy/60 to-transparent text-white">
                <div className="font-mono text-xs uppercase tracking-widest text-cyan mb-1">In the shop</div>
                <div className="font-display text-lg">St. George · Utah</div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7 space-y-16">
            <div>
              <div className="eyebrow mb-4">Overview</div>
              <h2 className="h-section mb-6">{content.overview.split(".")[0]}.</h2>
              <p className="text-lg text-muted-foreground leading-relaxed whitespace-pre-line">{content.overview}</p>
            </div>

            <div>
              <div className="eyebrow mb-4">Why it matters</div>
              <div className="grid sm:grid-cols-2 gap-6">
                {content.benefits.map((b) => (
                  <div key={b.title} className="p-6 rounded-lg border border-border bg-surface-2">
                    <div className="h-8 w-8 rounded-md bg-orange/10 text-orange inline-flex items-center justify-center mb-4">
                      <Check className="h-4 w-4" />
                    </div>
                    <div className="font-display text-lg font-semibold mb-2">{b.title}</div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{b.body}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="eyebrow mb-4">Deliverables</div>
              <ul className="grid sm:grid-cols-2 gap-3">
                {content.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-3 text-sm">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-orange shrink-0" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-surface-2 border-y border-border">
        <div className="container-x">
          <div className="eyebrow mb-4">Process</div>
          <h2 className="h-section mb-16 max-w-2xl">From first call to keys-in-hand delivery.</h2>
          <ol className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {content.process.map((p, i) => (
              <li key={p.step} className="relative p-6 bg-white rounded-lg border border-border">
                <div className="number-marker mb-4">{p.step}</div>
                <div className="font-display text-lg font-semibold mb-2">{p.title}</div>
                <p className="text-sm text-muted-foreground leading-relaxed">{p.body}</p>
                {i < content.process.length - 1 && (
                  <div className="hidden lg:block absolute right-0 top-1/2 h-px w-6 bg-orange -translate-y-1/2 translate-x-full" aria-hidden />
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <div className="eyebrow mb-4">FAQ</div>
            <h2 className="h-section mb-6">Common questions.</h2>
            <p className="text-muted-foreground">Missed one? Send it over — we answer every inquiry within one business day.</p>
          </div>
          <div className="lg:col-span-8 divide-y divide-border border-y border-border">
            {content.faq.map((item, i) => {
              const isOpen = open === i;
              return (
                <div key={i} className="py-6">
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="w-full flex items-start justify-between gap-6 text-left group"
                    aria-expanded={isOpen}
                  >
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

      <section className="section bg-charcoal text-white">
        <div className="container-x">
          <div className="eyebrow-light mb-4">Related services</div>
          <h2 className="h-section text-white mb-12">Keep building.</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {related.map((r) => (
              <Link
                key={r.path}
                to={r.path}
                className="group p-8 rounded-lg border border-white/10 hover:border-orange hover:bg-white/5 transition-all"
              >
                <div className="flex items-start justify-between mb-8">
                  <span className="font-mono text-xs uppercase tracking-widest text-white/40">Service</span>
                  <ArrowUpRight className="h-5 w-5 text-white/40 group-hover:text-orange group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
                <div className="font-display text-2xl">{r.title}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
