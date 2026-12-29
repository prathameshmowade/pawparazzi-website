import type { Metadata } from "next";
import Link from "next/link";
import { Check, Phone, ShieldCheck } from "lucide-react";
import {
  FIVE_SESSION_PACKAGES,
  FULL_GROOMING_INCLUDES,
  GROOMING_SESSION_STEPS,
  OTHER_SERVICES,
  SINGLE_SESSION_PACKAGES,
  SITE_INFO,
} from "@/data/site";
import { TransformationsGallery } from "@/components/TransformationsGallery";
import { TeamSection } from "@/components/TeamSection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { BookingCtaBanner } from "@/components/BookingCtaBanner";

export const metadata: Metadata = {
  title: "Top Rated Pet Grooming Spa in Hyderabad",
  description:
    "Experience premium pet grooming spa in Hyderabad at Pawparazzi with expert dog haircut, clean coat, trimmed nails, and fresh breath care for happy pets.",
};

const WHY_GROOMING = [
  {
    title: "Early Health Checks (We Spot Problems You Can’t)",
    description:
      "During grooming, we check skin, ears, teeth, paws, and coat for infections, lumps, parasites, and dental issues helping you catch problems early.",
  },
  {
    title: "Hyderabad Climate Protection",
    description:
      "Hyderabad’s heat causes overheating and monsoon humidity triggers fungal infections. We adjust grooming for each season — cooling cuts in summer, anti-fungal care in monsoon.",
  },
  {
    title: "Complete Hygiene (Not Just a Bath)",
    description:
      "Nails, ears, teeth, paw pads, hygiene areas — these need professional tools and safe techniques. We clean what home grooming usually misses.",
  },
  {
    title: "Less Stress for You & Your Pet",
    description:
      "Struggling at home hurts your bond. Our trained groomers calm anxious pets and finish gently — with care, not force.",
  },
];

export default function PetGroomingPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-brand-cream py-14 sm:py-20">
        <div className="mx-auto grid max-w-[1290px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-brand-primary">
              <Link href="/" className="hover:underline">
                Home
              </Link>
              <span>/</span>
              <span>Pet Grooming</span>
            </div>
            <h1 className="mt-3 font-heading text-4xl font-bold leading-tight text-brand-primary sm:text-5xl">
              All-Inclusive Pet Grooming & Spa Services in Hyderabad
            </h1>
            <p className="mt-4 text-base leading-relaxed text-neutral-900 sm:text-lg">
              Matted fur? Overgrown nails? Bad odour? Bring your pet in and take
              home a cleaner, happier, pampered fur-baby! No hidden charges. No
              rushed sessions. No stress.
            </p>

            <ul className="mt-5 flex flex-wrap gap-3">
              {[
                "8+ Years Serving Hyderabad",
                "All-Inclusive Packages",
                "No Surprise Add-Ons",
              ].map((b) => (
                <li
                  key={b}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 font-heading text-xs font-semibold text-black shadow-sm"
                >
                  <Check className="h-3.5 w-3.5 text-brand-primary" />
                  {b}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={SITE_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-brand-primary px-8 py-3.5 font-heading text-base font-semibold text-white hover:bg-brand-hover"
              >
                Book Appointment
              </a>
              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded-full border border-brand-primary px-6 py-3.5 font-heading text-sm font-semibold text-brand-primary hover:bg-brand-primary hover:text-white"
              >
                <Phone className="h-4 w-4" />
                Madhapur & Nallagandla
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-brand-border bg-white p-6 shadow-md">
              <img
                src="/wp-content/uploads/2026/02/DSC09245-copy1-scaled-e1772072588477.jpg"
                alt="Dog receiving gentle spa grooming at Pawparazzi"
                className="aspect-[4/3] w-full rounded-2xl object-cover"
              />
              <div className="mt-5 flex items-center justify-between rounded-2xl bg-brand-cream-soft p-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand-muted">
                    Services from
                  </p>
                  <p className="font-heading text-3xl font-bold text-brand-primary">
                    ₹250
                  </p>
                </div>
                <a
                  href={SITE_INFO.bookingHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-brand-primary px-5 py-2.5 font-heading text-sm font-semibold text-white hover:bg-brand-hover"
                >
                  Book Appointment
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Transformations */}
      <TransformationsGallery heading="Real Pets from Hyderabad. Real Transformations." />

      {/* What Every Grooming Session Covers */}
      <section className="bg-brand-cream-soft py-16 sm:py-20">
        <div className="mx-auto max-w-[1290px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-3xl">
            <h2 className="font-heading text-3xl font-bold text-black sm:text-4xl">
              What Every Grooming Session Covers
            </h2>
            <p className="mt-3 text-base leading-relaxed text-brand-slate">
              Home baths may help your pet smell nice, but professional grooming
              supports skin health, coat care, comfort, and early detection.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {GROOMING_SESSION_STEPS.map((step) => (
              <div
                key={step.title}
                className="overflow-hidden rounded-2xl border border-brand-border bg-white shadow-sm"
              >
                <div className="aspect-[4/3] overflow-hidden bg-brand-cream">
                  <img
                    src={step.image}
                    alt={step.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-lg font-bold text-black">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-slate">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Your Pet Needs Professional Grooming */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1290px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-3xl">
            <h2 className="font-heading text-3xl font-bold text-black sm:text-4xl">
              Why Your Pet Needs Professional Grooming
            </h2>
            <p className="mt-3 text-base text-brand-slate">
              At Pawparazzi, our pet grooming services in Hyderabad focus on
              comfort, hygiene, and season-ready coat care.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {WHY_GROOMING.map((w) => (
              <div
                key={w.title}
                className="rounded-2xl border border-brand-border bg-brand-cream-soft/60 p-7"
              >
                <ShieldCheck className="h-6 w-6 text-brand-primary" />
                <h3 className="mt-3 font-heading text-lg font-bold text-black">
                  {w.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-slate">
                  {w.description}
                </p>
              </div>
            ))}
          </div>

          {/* 5 Sessions 20% Discount + Single Session Pricing */}
          <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="rounded-3xl border border-brand-border bg-brand-cream p-8 lg:col-span-5">
              <h3 className="font-heading text-2xl font-bold text-black">
                Book 5 Sessions At{" "}
                <span className="text-brand-primary">20% Discount</span>
              </h3>
              <div className="mt-6 space-y-4">
                {FIVE_SESSION_PACKAGES.map((p) => (
                  <div
                    key={p.size}
                    className="rounded-2xl bg-white p-4 shadow-sm"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-heading text-base font-semibold text-black">
                        {p.size}
                      </span>
                      <span className="font-heading text-lg font-bold">
                        <span className="mr-2 font-normal text-brand-muted line-through">
                          {p.original}
                        </span>
                        <span className="text-brand-primary">{p.discounted}</span>
                      </span>
                    </div>
                    <p className="text-xs text-brand-muted">{p.detail}</p>
                  </div>
                ))}
              </div>
              <a
                href={SITE_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-block w-full rounded-full bg-brand-primary py-3 text-center font-heading text-sm font-semibold text-white hover:bg-brand-hover"
              >
                Claim 5-Session Pack
              </a>
            </div>

            <div className="rounded-3xl border border-brand-border bg-white p-8 lg:col-span-7">
              <h3 className="font-heading text-2xl font-bold text-black">
                Full Pet Grooming Packages
              </h3>
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {SINGLE_SESSION_PACKAGES.map((pkg) => (
                  <div
                    key={pkg.size}
                    className="rounded-2xl border border-brand-border bg-brand-cream-soft/60 p-5"
                  >
                    <div className="flex items-baseline justify-between">
                      <div>
                        <h4 className="font-heading text-base font-bold text-black">
                          {pkg.size}
                        </h4>
                        <p className="text-xs text-brand-muted">{pkg.weight}</p>
                      </div>
                      <span className="font-heading text-2xl font-bold text-brand-primary">
                        {pkg.price}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <ul className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {FULL_GROOMING_INCLUDES.map((inc) => (
                  <li
                    key={inc}
                    className="flex items-center gap-2 text-xs text-brand-slate sm:text-sm"
                  >
                    <Check className="h-4 w-4 shrink-0 text-brand-primary" />
                    {inc}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Quick Services */}
          <div className="mt-10 overflow-hidden rounded-3xl border border-brand-border bg-white">
            <div className="border-b border-brand-border px-6 py-4">
              <h3 className="font-heading text-lg font-bold text-black">
                À La Carte & Quick Services
              </h3>
            </div>
            <div className="divide-y divide-brand-border">
              {OTHER_SERVICES.map((s) => (
                <div
                  key={s.service}
                  className="flex flex-col justify-between gap-2 px-6 py-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="font-heading font-semibold text-black">
                      {s.service}
                    </p>
                    <p className="text-sm text-brand-slate">{s.included}</p>
                  </div>
                  <span className="font-heading text-base font-bold text-brand-primary">
                    {s.price}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <TeamSection />
      <ReviewsSection />

      <section className="bg-brand-cream-soft py-16">
        <div className="mx-auto max-w-[960px] px-4 sm:px-6 lg:px-10">
          <h2 className="mb-8 text-center font-heading text-3xl font-bold text-black">
            Frequently Asked Questions
          </h2>
          <FaqAccordion />
        </div>
      </section>

      <BookingCtaBanner />
    </div>
  );
}
