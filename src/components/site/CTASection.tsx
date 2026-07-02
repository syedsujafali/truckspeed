import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Phone } from "lucide-react";

export function CTASection({
  eyebrow = "Ready when you are",
  title = "Let's build the fleet your operation actually needs.",
  body = "Send us the vehicles, the trades your crews run, and the outcomes you need on the road. We'll come back with a scoped upfit proposal.",
}: { eyebrow?: string; title?: string; body?: string }) {
  return (
    <section className="bg-navy text-white relative overflow-hidden">
      <div className="absolute inset-0 grid-lines opacity-30 pointer-events-none" aria-hidden />
      <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-orange/20 blur-3xl pointer-events-none" aria-hidden />
      <div className="container-x section relative">
        <div className="grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <div className="eyebrow-light mb-6">
              <span className="h-1.5 w-1.5 rounded-full bg-orange" /> {eyebrow}
            </div>
            <h2 className="h-section text-white mb-6 max-w-3xl">{title}</h2>
            <p className="text-white/70 max-w-2xl text-lg leading-relaxed">{body}</p>
          </div>
          <div className="lg:col-span-4 flex flex-col gap-3">
            <Link to="/contact" className="btn-primary justify-between text-base">
              Start a project <ArrowUpRight className="h-5 w-5" />
            </Link>
            <a href="tel:4354141778" className="btn-ghost justify-between text-base">
              435.414.1778 <Phone className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
