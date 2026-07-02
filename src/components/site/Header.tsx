import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, ChevronRight } from "lucide-react";
import { PRIMARY_NAV, SERVICES } from "./nav-data";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "bg-[#0B1F33]/90 backdrop-blur-md border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <div className="container-x flex h-20 items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 text-white group" aria-label="Truck and Speed home">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-md bg-orange text-white font-display font-bold text-lg leading-none">
            T
            <span className="absolute -bottom-1 -right-1 h-2 w-2 rounded-full bg-cyan pulse-dot" aria-hidden />
          </div>
          <div className="leading-none">
            <div className="font-display font-bold text-[15px] tracking-tight">TRUCK & SPEED</div>
            <div className="font-mono text-[9px] uppercase tracking-[0.22em] text-white/50 mt-0.5">Upfit · Fabricate · Deploy</div>
          </div>
        </Link>

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-8">
          {PRIMARY_NAV.map((item) => (
            <Link
              key={item.label}
              to={item.path}
              className="text-sm text-white/80 hover:text-white font-medium link-underline transition-colors"
              activeProps={{ className: "text-white" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a href="tel:4354141778" className="text-sm font-mono text-white/70 hover:text-white transition-colors">
            435.414.1778
          </a>
          <Link to="/contact" className="btn-primary text-sm">
            Request Quote <ChevronRight className="h-4 w-4" />
          </Link>
        </div>

        <button
          className="lg:hidden inline-flex items-center justify-center h-11 w-11 rounded-md text-white border border-white/15"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-[#0B1F33] border-t border-white/10 max-h-[calc(100vh-5rem)] overflow-y-auto">
          <div className="container-x py-8 space-y-8">
            <nav aria-label="Mobile primary" className="flex flex-col gap-4">
              {PRIMARY_NAV.filter((i) => !i.isServices).map((item) => (
                <Link
                  key={item.label}
                  to={item.path}
                  onClick={() => setOpen(false)}
                  className="text-2xl font-display font-semibold text-white"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div>
              <div className="eyebrow-light mb-3">Services</div>
              <div className="flex flex-col gap-2">
                {SERVICES.map((s) => (
                  <Link
                    key={s.path}
                    to={s.path}
                    onClick={() => setOpen(false)}
                    className="text-white/80 hover:text-white text-base"
                  >
                    {s.title}
                  </Link>
                ))}
              </div>
            </div>
            <Link to="/contact" onClick={() => setOpen(false)} className="btn-primary w-full justify-center">
              Request Quote <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
