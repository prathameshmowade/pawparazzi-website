import type { Metadata } from "next";
import Link from "next/link";
import { Check, MapPin, Phone } from "lucide-react";
import {
  FIVE_SESSION_PACKAGES,
  FULL_GROOMING_INCLUDES,
  GROOMING_SESSION_STEPS,
  LOCATIONS,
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
      {/* Dark Photo Hero Banner */}
      <section
        className="relative flex min-h-[300px] items-center bg-cover bg-center py-16 lg:min-h-[340px]"
        style={{
          backgroundImage:
            "url('/wp-content/uploads/2026/05/IMG-20260505-WA0058-2.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/55" />
        <div className="p6-section-px relative z-10 w-full text-white">
          <div className="flex items-center gap-2 font-heading text-[14px] font-medium uppercase tracking-[1px] text-[#FBCBA4]">
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <span>/</span>
            <span>Pet Grooming</span>
          </div>
          <h2 className="mt-3 font-heading text-[36px] font-medium leading-[1.13] text-white sm:text-[47px] sm:leading-[53.11px]">
            Pet Grooming
          </h2>
          <p className="mt-3 max-w-[680px] font-sans text-[16px] leading-[26px] text-white/90">
            All-Inclusive Pet Grooming &amp; Spa Services in Hyderabad — No
            hidden charges. No rushed sessions. No stress.
          </p>
          <div className="mt-6">
            <a
              href={SITE_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-[6px] bg-[#A3342D] px-[25px] py-[12px] font-heading text-[16px] font-medium leading-[19px] text-white transition-colors hover:bg-[#911B13]"
            >
              Book Appointment
            </a>
          </div>
        </div>
      </section>

      {/* Pricing Highlight Intro */}
      <section className="bg-white py-[55px] lg:py-[90px]">
        <div className="p6-section-px grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="font-heading text-[34px] font-semibold leading-[1.1] tracking-[-0.02em] text-[#A3342D] lg:text-[52px]">
              All-Inclusive Pet Grooming &amp; Spa Services in Hyderabad
            </h1>
            <p className="mt-4 font-sans text-[16px] leading-[26px] text-[#86898C]">
              Matted fur? Overgrown nails? Bad odour? Bring your pet in and take
              home a cleaner, happier, pampered fur-baby!
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {[
                "8+ Years Serving Hyderabad",
                "All-Inclusive Packages",
                "No Surprise Add-Ons",
              ].map((b) => (
                <span
                  key={b}
                  className="inline-flex items-center gap-2 rounded-full border border-[#E5E5DC] bg-[#F9F9F1] px-4 py-1.5 font-heading text-[14px] font-medium text-black"
                >
                  <Check className="h-3.5 w-3.5 text-[#A3342D]" />
                  {b}
                </span>
              ))}
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href={SITE_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-[6px] bg-[#A3342D] px-[25px] py-[12px] font-heading text-[16px] font-medium text-white hover:bg-[#911B13]"
              >
                Book Appointment
              </a>
              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded-[6px] border border-[#A3342D] px-[22px] py-[12px] font-heading text-[15px] font-medium text-[#A3342D] hover:bg-[#A3342D] hover:text-white"
              >
                <Phone className="h-4 w-4" />
                {SITE_INFO.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[16px] border-[0.5px] border-[#86898C] bg-white p-5">
              <img
                src="/wp-content/uploads/2026/02/DSC09245-copy1-scaled-e1772072588477.jpg"
                alt="Dog receiving gentle spa grooming at Pawparazzi"
                className="aspect-[4/3] w-full rounded-[12px] object-cover"
              />
              <div className="mt-4 flex items-center justify-between rounded-[12px] bg-[#F1E8DB] p-4">
                <div>
                  <p className="font-heading text-[12px] font-medium uppercase tracking-[1px] text-[#86898C]">
                    Services from
                  </p>
                  <h3 className="font-heading text-[35px] font-medium leading-none text-[#A3342D]">
                    ₹250
                  </h3>
                </div>
                <a
                  href={SITE_INFO.bookingHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-[6px] bg-[#A3342D] px-5 py-2.5 font-heading text-[15px] font-medium text-white hover:bg-[#911B13]"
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

      {/* 7-Step Grooming Coverage */}
      <section className="bg-white py-[60px] lg:py-[90px]">
        <div className="p6-section-px">
          <h2 className="font-heading text-[31px] font-medium leading-[1.13] text-[#A3342D] sm:text-[47px] sm:leading-[53.11px]">
            What Every Grooming Session Covers
          </h2>
          <p className="mt-3 max-w-[740px] font-sans text-[16px] leading-[26px] text-[#86898C]">
            Home baths may help your pet smell nice, but professional grooming
            supports skin health, coat care, comfort, and early detection.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-[30px] sm:grid-cols-2 lg:grid-cols-3">
            {GROOMING_SESSION_STEPS.map((step) => (
              <div
                key={step.title}
                className="overflow-hidden rounded-[12px] border border-[#E5E5DC] bg-white"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#F1E8DB]">
                  <img
                    src={step.image}
                    alt={step.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h4 className="font-heading text-[23px] font-medium leading-[27.945px] text-[#A3342D]">
                    {step.title}
                  </h4>
                  <p className="mt-2 font-sans text-[16px] leading-[26px] text-[#86898C]">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Professional Grooming + Stats */}
      <section className="bg-[#F9F9F1] py-[60px] lg:py-[90px]">
        <div className="p6-section-px">
          <h2 className="font-heading text-[31px] font-medium leading-[1.13] text-[#A3342D] sm:text-[47px] sm:leading-[53.11px]">
            Why Your Pet Needs Professional Grooming
          </h2>
          <p className="mt-3 font-sans text-[16px] leading-[26px] text-[#86898C]">
            At Pawparazzi, our pet grooming services in Hyderabad focus on
            comfort, hygiene, and season-ready coat care.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-[30px] md:grid-cols-2">
            {WHY_GROOMING.map((w) => (
              <div
                key={w.title}
                className="rounded-[16px] border border-[#E5E5DC] bg-white p-7"
              >
                <h5 className="font-heading text-[23px] font-medium leading-[27.945px] text-[#A3342D]">
                  {w.title}
                </h5>
                <p className="mt-3 font-sans text-[16px] leading-[26px] text-[#86898C]">
                  {w.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 grid grid-cols-2 gap-8 lg:grid-cols-4">
            {[
              { value: "2", label: "Locations" },
              { value: "8+", label: "Years" },
              { value: "10000+", label: "Pets Served" },
              { value: "100%", label: "Pet Safe Products" },
            ].map((s) => (
              <div key={s.label}>
                <p className="font-heading text-[36px] font-medium leading-none text-[rgba(145,27,19,0.65)] xl:text-[64px]">
                  {s.value}
                </p>
                <p className="mt-2 font-heading text-[18px] font-medium text-black">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full Grooming Pricing Cards (#A3342D Headers + 48px White Prices) */}
      <section className="bg-white py-[60px] lg:py-[100px]">
        <div className="p6-section-px">
          <h6 className="font-heading text-[14px] font-medium uppercase leading-[14px] tracking-[1px] text-[#A3342D]">
            SERVICES &amp; PRICING
          </h6>
          <h2 className="mt-3 font-heading text-[31px] font-medium leading-[1.13] text-[#A3342D] sm:text-[47px] sm:leading-[53.11px]">
            Full Grooming &amp; Quick Services
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SINGLE_SESSION_PACKAGES.map((pkg) => (
              <div
                key={pkg.size}
                className="overflow-hidden rounded-[16px] border-[0.5px] border-[#86898C] bg-white"
              >
                <div className="bg-[#A3342D] px-6 py-7 text-white">
                  <p className="font-heading text-[19px] font-medium">{pkg.size}</p>
                  <p className="mt-1 font-sans text-[13px] text-[#FBCBA4]">
                    {pkg.weight}
                  </p>
                  <h4 className="mt-4 font-heading text-[42px] font-medium leading-none text-white lg:text-[48px]">
                    {pkg.price.replace(" ", "")}
                  </h4>
                </div>
                <ul className="space-y-2.5 p-6">
                  {FULL_GROOMING_INCLUDES.map((inc) => (
                    <li
                      key={inc}
                      className="flex items-start gap-2 font-sans text-[14px] leading-[22px] text-[#86898C]"
                    >
                      <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-[#A3342D]" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* 5-Session Pack + Quick Services */}
          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="rounded-[16px] border border-[#E5E5DC] bg-[#F1E8DB] p-8 lg:col-span-5">
              <h3 className="font-heading text-[28px] font-medium leading-[34px] text-black">
                Book 5 Sessions At{" "}
                <span className="text-[#A3342D]">20% Discount</span>
              </h3>
              <div className="mt-6 space-y-4">
                {FIVE_SESSION_PACKAGES.map((p) => (
                  <div key={p.size} className="rounded-[12px] bg-white p-4">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-heading text-[16px] font-medium text-black">
                        {p.size}
                      </span>
                      <span className="font-heading text-[18px] font-medium">
                        <span className="mr-2 text-[#86898C] line-through">
                          {p.original}
                        </span>
                        <span className="text-[#A3342D]">{p.discounted}</span>
                      </span>
                    </div>
                    <p className="mt-1 font-sans text-[13px] text-[#86898C]">
                      {p.detail}
                    </p>
                  </div>
                ))}
              </div>
              <a
                href={SITE_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-block w-full rounded-[6px] bg-[#A3342D] py-3 text-center font-heading text-[16px] font-medium text-white hover:bg-[#911B13]"
              >
                Claim 5-Session Pack
              </a>
            </div>

            <div className="rounded-[16px] border-[0.5px] border-[#86898C] bg-white p-8 lg:col-span-7">
              <h3 className="font-heading text-[28px] font-medium leading-[34px] text-[#A3342D]">
                Quick Services
              </h3>
              <div className="mt-5 divide-y divide-[#86898C]">
                {OTHER_SERVICES.map((s) => (
                  <div
                    key={s.service}
                    className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-center"
                  >
                    <div>
                      <h6 className="font-heading text-[16px] font-medium text-black">
                        {s.service}
                      </h6>
                      <p className="font-sans text-[14px] text-[#86898C]">
                        {s.included}
                      </p>
                    </div>
                    <span className="font-heading text-[18px] font-medium text-[#A3342D]">
                      {s.price}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <TeamSection />
      <ReviewsSection />

      {/* 2 Locations Block */}
      <section className="bg-white py-[50px]">
        <div className="p6-section-px">
          <h2 className="font-heading text-[31px] font-medium leading-[1.13] text-[#A3342D] sm:text-[47px]">
            Visit Our Grooming Spas
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {LOCATIONS.slice(0, 2).map((loc) => (
              <div
                key={loc.slug}
                className="flex flex-col justify-between rounded-[16px] border border-[#E5E5DC] bg-[#F9F9F1] p-7"
              >
                <div>
                  <h3 className="font-heading text-[28px] font-medium text-black">
                    {loc.name}
                  </h3>
                  <p className="mt-3 flex items-start gap-2 font-sans text-[15px] leading-[24px] text-[#86898C]">
                    <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#A3342D]" />
                    {loc.address}
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href={loc.href}
                    className="rounded-[6px] bg-[#A3342D] px-6 py-2.5 font-heading text-[15px] font-medium text-white hover:bg-[#911B13]"
                  >
                    Visit
                  </Link>
                  <a
                    href={loc.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-[6px] border border-[#86898C] px-6 py-2.5 font-heading text-[15px] font-medium text-black hover:border-[#A3342D] hover:text-[#A3342D]"
                  >
                    Get Directions
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-[60px] lg:py-[90px]">
        <div className="p6-section-px">
          <h2 className="mb-8 text-center font-heading text-[31px] font-medium text-[#A3342D] sm:text-[47px]">
            Frequently Asked Questions
          </h2>
          <FaqAccordion />
        </div>
      </section>

      <BookingCtaBanner buttonText="Book Appointment" />
    </div>
  );
}
