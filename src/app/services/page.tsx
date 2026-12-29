import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE_INFO } from "@/data/site";
import { BookingCtaBanner } from "@/components/BookingCtaBanner";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore pet grooming, luxury spa, retail shopping, and professional pet photography services offered by Pawparazzi in Hyderabad.",
};

export default function ServicesPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-brand-cream py-16 sm:py-24">
        <div className="mx-auto max-w-[1290px] px-4 text-center sm:px-6 lg:px-10">
          <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">
            OUR SERVICES
          </p>
          <h1 className="mx-auto mt-3 max-w-3xl font-heading text-4xl font-bold leading-tight text-brand-primary sm:text-5xl">
            Pet Services in Hyderabad Offered by Pawparazzi
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-neutral-800 sm:text-lg">
            Get your pet pampered, relaxed, and photographed beautifully — all
            in one calm, pet-first visit.
          </p>
        </div>
      </section>

      {/* Main Service Cards */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-[1290px] grid-cols-1 gap-8 px-4 sm:px-6 md:grid-cols-2 lg:px-10">
          <Link
            href="/pet-grooming"
            className="group overflow-hidden rounded-3xl border border-brand-border bg-brand-cream-soft shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="aspect-[16/10] overflow-hidden bg-brand-cream">
              <img
                src="/wp-content/uploads/2026/03/DSC08976-copy.jpg"
                alt="Pet Grooming at Pawparazzi"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="p-8">
              <span className="font-heading text-xs font-bold uppercase tracking-widest text-brand-primary">
                01 / Grooming & Spa
              </span>
              <h2 className="mt-2 font-heading text-2xl font-bold text-black group-hover:text-brand-primary sm:text-3xl">
                Pet Grooming
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-brand-slate sm:text-base">
                Gentle, stress-free grooming sessions with deep cleansing baths,
                breed-specific styling, nail clipping, ear & teeth cleaning, and
                live CCTV visibility. Services starting from ₹250.
              </p>
              <span className="mt-5 inline-flex items-center gap-2 font-heading text-sm font-semibold text-brand-primary">
                Explore Pet Grooming
                <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          </Link>

          <Link
            href="/pet-photography"
            className="group overflow-hidden rounded-3xl border border-brand-border bg-brand-cream-soft shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="aspect-[16/10] overflow-hidden bg-brand-cream">
              <img
                src="/wp-content/uploads/2026/03/IMG_9365_Original1-scaled.jpg"
                alt="Professional Pet Photography at Pawparazzi"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="p-8">
              <span className="font-heading text-xs font-bold uppercase tracking-widest text-brand-primary">
                02 / Timeless Portraits
              </span>
              <h2 className="mt-2 font-heading text-2xl font-bold text-black group-hover:text-brand-primary sm:text-3xl">
                Pet Photography
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-brand-slate sm:text-base">
                Studio & outdoor pet photoshoots, birthday celebrations, and
                family portraits that preserve your bond forever. Packages from
                ₹19,500/- with archival prints and Memory Box.
              </p>
              <span className="mt-5 inline-flex items-center gap-2 font-heading text-sm font-semibold text-brand-primary">
                Explore Pet Photography
                <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          </Link>
        </div>

        {/* Highlight Banner */}
        <div className="mx-auto mt-12 max-w-[1290px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-brand-primary p-8 text-white sm:flex-row sm:items-center sm:p-12">
            <div className="max-w-2xl">
              <h2 className="font-heading text-2xl font-bold sm:text-3xl">
                Get your pet pampered, relaxed, and photographed beautifully, all
                in one visit.
              </h2>
            </div>
            <a
              href={SITE_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 rounded-full bg-white px-7 py-3.5 font-heading text-sm font-bold text-brand-primary transition-colors hover:bg-brand-cream sm:text-base"
            >
              Book Appointment
            </a>
          </div>
        </div>
      </section>

      <BookingCtaBanner />
    </div>
  );
}
