import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Instagram, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { LOCATIONS, SITE_INFO } from "@/data/site";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Pawparazzi in Madhapur, Nallagandla, or Banjara Hills, Hyderabad. Open Mon–Sun 9:30 AM – 10:30 PM.",
};

export default function ContactUsPage() {
  return (
    <div>
      {/* Header */}
      <section className="bg-brand-cream py-14 sm:py-20">
        <div className="mx-auto max-w-[1290px] px-4 sm:px-6 lg:px-10">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-brand-primary">
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <span>/</span>
            <span>Contact Us</span>
          </div>
          <h1 className="mt-3 font-heading text-4xl font-bold text-brand-primary sm:text-5xl">
            Contact Us
          </h1>
          <p className="mt-4 max-w-2xl text-base text-neutral-800 sm:text-lg">
            Have a question about grooming, spa packages, pet retail, or a
            photoshoot? Reach out to our team — we’re open 7 days a week.
          </p>
        </div>
      </section>

      {/* Form + Info Grid */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-[1290px] grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
          {/* Info Column */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-brand-border bg-brand-cream-soft p-7">
              <h2 className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">
                General Inquiries
              </h2>
              <a
                href="mailto:csm@pawparazzistore.com"
                className="mt-2 flex items-center gap-2.5 font-heading text-base font-semibold text-black hover:text-brand-primary"
              >
                <Mail className="h-4 w-4 text-brand-primary" />
                csm@pawparazzistore.com
              </a>
              <a
                href={SITE_INFO.phoneHref}
                className="mt-2 flex items-center gap-2.5 font-heading text-base font-semibold text-black hover:text-brand-primary"
              >
                <Phone className="h-4 w-4 text-brand-primary" />
                {SITE_INFO.phoneDisplay}
              </a>
            </div>

            <div className="rounded-3xl border border-brand-border bg-brand-cream-soft p-7">
              <h2 className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">
                Primary Studio Address
              </h2>
              <p className="mt-2 flex items-start gap-2.5 text-sm leading-relaxed text-neutral-800">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
                {LOCATIONS[0].address}
              </p>
            </div>

            <div className="rounded-3xl border border-brand-border bg-brand-cream-soft p-7">
              <h2 className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">
                Hours
              </h2>
              <p className="mt-2 flex items-center gap-2.5 font-heading text-base font-semibold text-black">
                <Clock className="h-4 w-4 text-brand-primary" />
                {SITE_INFO.hours}
              </p>
            </div>

            <div className="rounded-3xl border border-brand-border bg-brand-cream-soft p-7">
              <h2 className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">
                Socials
              </h2>
              <div className="mt-3 flex flex-wrap gap-3">
                <a
                  href={SITE_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 font-heading text-sm font-semibold text-black shadow-sm hover:text-brand-primary"
                >
                  <MessageCircle className="h-4 w-4 text-[#25D366]" />
                  WhatsApp
                </a>
                <a
                  href={SITE_INFO.instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 font-heading text-sm font-semibold text-black shadow-sm hover:text-brand-primary"
                >
                  <Instagram className="h-4 w-4 text-brand-primary" />
                  Instagram
                </a>
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div className="rounded-3xl border border-brand-border bg-white p-8 shadow-sm lg:col-span-7">
            <h2 className="font-heading text-2xl font-bold text-black">
              Send us a message
            </h2>
            <p className="mt-1 text-sm text-brand-muted">
              Fill out your pet details below and connect directly with our
              front desk.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Office Locations */}
      <section className="bg-brand-cream-soft py-16 sm:py-20">
        <div className="mx-auto max-w-[1290px] px-4 sm:px-6 lg:px-10">
          <h2 className="text-center font-heading text-3xl font-bold text-black sm:text-4xl">
            Office Locations
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {LOCATIONS.map((loc) => (
              <div
                key={loc.slug}
                className="flex flex-col justify-between rounded-3xl border border-brand-border bg-white p-7"
              >
                <div>
                  <h3 className="font-heading text-xl font-bold text-black">
                    {loc.name}
                  </h3>
                  <p className="mt-3 flex items-start gap-2 text-sm leading-relaxed text-brand-slate">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
                    {loc.address}
                  </p>
                  <a
                    href={SITE_INFO.phoneHref}
                    className="mt-3 inline-flex items-center gap-2 font-heading text-sm font-semibold text-black hover:text-brand-primary"
                  >
                    <Phone className="h-4 w-4 text-brand-primary" />
                    {loc.phone}
                  </a>
                </div>
                <a
                  href={loc.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-block rounded-full border border-brand-primary px-5 py-2 text-center font-heading text-sm font-semibold text-brand-primary transition-colors hover:bg-brand-primary hover:text-white"
                >
                  Get Directions
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
