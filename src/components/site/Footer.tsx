import { Link } from "@tanstack/react-router";
import { ArrowUp, Instagram, Linkedin, Youtube, Facebook, Phone, MapPin, Mail } from "lucide-react";
import { SERVICES, INDUSTRIES } from "./nav-data";

export function Footer() {
  return (
    <footer className="bg-navy-2 text-white pt-24 pb-10 relative overflow-hidden">
      <div className="absolute inset-0 grid-lines opacity-40 pointer-events-none" aria-hidden />
      <div className="container-x relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-md bg-orange font-display font-bold text-lg">T</div>
              <div className="font-display font-bold tracking-tight">TRUCK & SPEED</div>
            </div>
            <p className="text-white/70 text-sm leading-relaxed max-w-sm">
              Precision upfitting, fleet customization, and industrial media for commercial operators who
              measure downtime in dollars.
            </p>
            <form
              className="flex items-center gap-2 max-w-sm"
              onSubmit={(e) => { e.preventDefault(); alert("Thanks — we'll be in touch."); }}
            >
              <label htmlFor="newsletter" className="sr-only">Email address</label>
              <input
                id="newsletter"
                type="email"
                required
                placeholder="Field notes to your inbox"
                className="flex-1 bg-white/5 border border-white/10 rounded-full px-5 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-orange"
              />
              <button className="btn-primary" aria-label="Subscribe">Join</button>
            </form>
          </div>

          <div className="lg:col-span-2">
            <div className="eyebrow-light mb-4">Services</div>
            <ul className="space-y-2.5">
              {SERVICES.slice(0, 6).map((s) => (
                <li key={s.path}>
                  <Link to={s.path} className="text-white/70 hover:text-white text-sm">{s.short}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <div className="eyebrow-light mb-4">Studio</div>
            <ul className="space-y-2.5">
              {SERVICES.slice(6).map((s) => (
                <li key={s.path}>
                  <Link to={s.path} className="text-white/70 hover:text-white text-sm">{s.short}</Link>
                </li>
              ))}
              <li><Link to="/portfolio" className="text-white/70 hover:text-white text-sm">Portfolio</Link></li>
              <li><Link to="/process" className="text-white/70 hover:text-white text-sm">Process</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <div className="eyebrow-light mb-4">Industries</div>
            <ul className="space-y-2.5">
              {INDUSTRIES.slice(0, 7).map((i) => (
                <li key={i.name}>
                  <Link to="/industries" className="text-white/70 hover:text-white text-sm">{i.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <div className="eyebrow-light mb-4">Contact</div>
            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-2"><Phone className="h-4 w-4 mt-0.5 text-orange" /><a href="tel:4354141778" className="hover:text-white">435.414.1778</a></li>
              <li className="flex items-start gap-2"><Mail className="h-4 w-4 mt-0.5 text-orange" /><a href="mailto:build@truckandspeed.com" className="hover:text-white">build@truckandspeed.com</a></li>
              <li className="flex items-start gap-2"><MapPin className="h-4 w-4 mt-0.5 text-orange" /><span>1141 E 540 N #1<br />St. George, UT 84770</span></li>
            </ul>
            <div className="flex items-center gap-3 mt-5">
              {[
                { Icon: Instagram, label: "Instagram" },
                { Icon: Linkedin, label: "LinkedIn" },
                { Icon: Youtube, label: "YouTube" },
                { Icon: Facebook, label: "Facebook" },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="h-9 w-9 inline-flex items-center justify-center rounded-full border border-white/15 hover:bg-orange hover:border-orange transition-colors"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="h-px w-full relative my-8 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-orange to-transparent" />
        </div>

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="text-white/50 text-xs font-mono">
            © {new Date().getFullYear()} Truck & Speed LLC. Built in St. George, Utah.
          </p>
          <div className="flex items-center gap-6 text-xs text-white/50">
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Terms</a>
            <a href="#" className="hover:text-white">Accessibility</a>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex items-center gap-2 hover:text-white"
              aria-label="Back to top"
            >
              Back to top <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
