import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { PageHero } from "@/components/site/PageHero";
import { useState } from "react";
import { z } from "zod";
import { Phone, Mail, MapPin, Clock, ArrowRight } from "lucide-react";
import { toast } from "sonner";

const schema = z.object({
  name: z.string().trim().min(2, "Name required").max(100),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  email: z.string().trim().email("Valid email required").max(255),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  service: z.string().trim().max(80),
  fleet: z.string().trim().max(40),
  message: z.string().trim().min(10, "Tell us a bit more").max(2000),
});

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Truck & Speed" },
      { name: "description", content: "Request a quote, book a discovery call, or visit the Truck & Speed workshop in St. George, Utah. Call 435.414.1778." },
      { property: "og:title", content: "Contact Truck & Speed" },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

function Contact() {
  const [submitting, setSubmitting] = useState(false);
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Contact the studio"
        title={<>Send us the fleet. We'll send back a <span className="text-orange">plan</span>.</>}
        body="Every inquiry is answered by a human within one business day. Fastest path to a real proposal starts with a phone call."
        crumbs={[{ label: "Home", to: "/" }, { label: "Contact" }]}
      />

      <section className="section">
        <div className="container-x grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-8">
            <div>
              <div className="eyebrow mb-4">Direct lines</div>
              <ul className="space-y-5">
                <li className="flex items-start gap-4">
                  <span className="h-10 w-10 rounded-md bg-orange/10 text-orange inline-flex items-center justify-center shrink-0"><Phone className="h-5 w-5" /></span>
                  <div>
                    <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Phone</div>
                    <a href="tel:4354141778" className="font-display text-xl hover:text-orange">435.414.1778</a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="h-10 w-10 rounded-md bg-orange/10 text-orange inline-flex items-center justify-center shrink-0"><Mail className="h-5 w-5" /></span>
                  <div>
                    <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Email</div>
                    <a href="mailto:build@truckandspeed.com" className="font-display text-xl hover:text-orange">build@truckandspeed.com</a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="h-10 w-10 rounded-md bg-orange/10 text-orange inline-flex items-center justify-center shrink-0"><MapPin className="h-5 w-5" /></span>
                  <div>
                    <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Shop & Studio</div>
                    <div className="font-display text-xl">1141 E 540 N #1<br />St. George, UT 84770</div>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="h-10 w-10 rounded-md bg-orange/10 text-orange inline-flex items-center justify-center shrink-0"><Clock className="h-5 w-5" /></span>
                  <div>
                    <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Hours</div>
                    <div>Mon–Fri · 7:00 AM – 6:00 PM MT</div>
                    <div className="text-sm text-muted-foreground">Saturday by appointment</div>
                  </div>
                </li>
              </ul>
            </div>

            <div className="rounded-lg overflow-hidden border border-border aspect-[4/3]">
              <iframe
                title="Truck & Speed St. George Utah"
                src="https://maps.google.com/maps?q=1141%20E%20540%20N%20St%20George%20UT%2084770&t=&z=14&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full grayscale contrast-125"
                loading="lazy"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const fd = new FormData(e.currentTarget);
                const data = Object.fromEntries(fd.entries());
                const parsed = schema.safeParse(data);
                if (!parsed.success) {
                  toast.error(parsed.error.issues[0]?.message ?? "Please review the form.");
                  return;
                }
                setSubmitting(true);
                setTimeout(() => {
                  setSubmitting(false);
                  toast.success("Got it. We'll be in touch within one business day.");
                  (e.target as HTMLFormElement).reset();
                }, 800);
              }}
              className="p-8 md:p-10 rounded-lg border border-border bg-surface-2 space-y-6"
            >
              <div>
                <div className="eyebrow mb-3">Request a quote</div>
                <h2 className="h-section text-3xl">Tell us about the build.</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <Field name="name" label="Name" required />
                <Field name="company" label="Company" />
                <Field name="email" label="Email" type="email" required />
                <Field name="phone" label="Phone" type="tel" />
                <Select name="service" label="Primary interest" required options={[
                  "Truck & Van Upfitting",
                  "Fleet Vehicle Customization",
                  "Commercial Accessories",
                  "Manufacturer Representation",
                  "Consulting & Advisory",
                  "Industrial Marketing",
                  "Photography / Video",
                  "Other",
                ]} />
                <Select name="fleet" label="Fleet size" required options={["1–5 vehicles", "6–20 vehicles", "21–50 vehicles", "51+ vehicles", "Not fleet-specific"]} />
              </div>
              <Textarea name="message" label="Project details" required />
              <button type="submit" disabled={submitting} className="btn-primary w-full justify-center text-base">
                {submitting ? "Sending…" : "Send request"} <ArrowRight className="h-4 w-4" />
              </button>
              <p className="text-xs text-muted-foreground">By submitting, you agree to be contacted about your inquiry. No newsletter opt-in.</p>
            </form>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

function Field({ name, label, type = "text", required }: { name: string; label: string; type?: string; required?: boolean }) {
  return (
    <label className="block">
      <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground">{label}{required && <span className="text-orange"> *</span>}</span>
      <input name={name} type={type} required={required} className="mt-2 w-full bg-white border border-border rounded-md px-4 py-3 text-sm focus:outline-none focus:border-orange focus:ring-1 focus:ring-orange" />
    </label>
  );
}

function Select({ name, label, options, required }: { name: string; label: string; options: string[]; required?: boolean }) {
  return (
    <label className="block">
      <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground">{label}{required && <span className="text-orange"> *</span>}</span>
      <select name={name} required={required} defaultValue="" className="mt-2 w-full bg-white border border-border rounded-md px-4 py-3 text-sm focus:outline-none focus:border-orange focus:ring-1 focus:ring-orange">
        <option value="" disabled>Select…</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </label>
  );
}

function Textarea({ name, label, required }: { name: string; label: string; required?: boolean }) {
  return (
    <label className="block">
      <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground">{label}{required && <span className="text-orange"> *</span>}</span>
      <textarea name={name} rows={6} required={required} className="mt-2 w-full bg-white border border-border rounded-md px-4 py-3 text-sm focus:outline-none focus:border-orange focus:ring-1 focus:ring-orange resize-y" />
    </label>
  );
}
