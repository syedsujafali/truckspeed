import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

export function PageHero({
  eyebrow,
  title,
  body,
  crumbs,
  meta,
}: {
  eyebrow: string;
  title: ReactNode;
  body?: string;
  crumbs?: { label: string; to?: string }[];
  meta?: { label: string; value: string }[];
}) {
  return (
    <section className="bg-navy text-white relative overflow-hidden">
      <div className="absolute inset-0 grid-lines opacity-30 pointer-events-none" aria-hidden />
      <div className="absolute -left-40 top-1/2 h-96 w-96 rounded-full bg-cyan/10 blur-3xl pointer-events-none" aria-hidden />
      <div className="container-x pt-16 md:pt-24 pb-20 md:pb-28 relative">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mb-10 text-xs font-mono text-white/50">
            <ol className="flex items-center gap-2 flex-wrap">
              {crumbs.map((c, i) => (
                <li key={i} className="flex items-center gap-2">
                  {c.to ? (
                    <Link to={c.to} className="hover:text-white">{c.label}</Link>
                  ) : (
                    <span className="text-white/70">{c.label}</span>
                  )}
                  {i < crumbs.length - 1 && <ChevronRight className="h-3 w-3 text-white/30" />}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 reveal">
            <div className="eyebrow-light mb-6">
              <span className="h-1.5 w-1.5 rounded-full bg-orange" /> {eyebrow}
            </div>
            <h1 className="h-display text-white">{title}</h1>
            {body && <p className="mt-8 text-white/70 text-lg md:text-xl max-w-2xl leading-relaxed">{body}</p>}
          </div>
          {meta && (
            <div className="lg:col-span-4 lg:pl-8 lg:border-l border-white/10 reveal-delay-1">
              <div className="grid grid-cols-2 gap-6">
                {meta.map((m) => (
                  <div key={m.label}>
                    <div className="text-xs font-mono uppercase tracking-widest text-white/40 mb-2">{m.label}</div>
                    <div className="font-display text-xl text-white">{m.value}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
