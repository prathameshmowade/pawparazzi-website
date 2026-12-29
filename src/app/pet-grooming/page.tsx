import type { Metadata } from "next";
import Link from "next/link";
import { Check, Phone } from "lucide-react";
import {
  FULL_GROOMING_INCLUDES,
  GROOMING_FAQS,
  GROOMING_SESSION_STEPS,
  LOCATIONS,
  SINGLE_SESSION_PACKAGES,
  SITE_INFO,
} from "@/data/site";
import { TransformationsGallery } from "@/components/TransformationsGallery";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { TeamSection } from "@/components/TeamSection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "Top Rated Pet Grooming Spa in Hyderabad",
  description:
    "Experience premium pet grooming spa in Hyderabad at Pawparazzi with expert dog haircut, clean coat, trimmed nails, and fresh breath care for happy pets.",
};

const WHY_GROOMING = [
  {
    title: "Early Health Checks (We Spot Problems You Can’t)",
    description:
      "During grooming, we check skin, ears, teeth, paws, and coat for infections, lumps, parasites, and dental issues helping you catch problems early and avoid costly vet visits.",
  },
  {
    title: "Hyderabad Climate Protection",
    description:
      "Hyderabad’s heat causes overheating. Monsoon humidity triggers fungal infections. We adjust grooming for each season cooling cuts in summer, anti-fungal care in monsoon, comfort care in winter.",
  },
  {
    title: "Complete Hygiene (Not Just a Bath)",
    description:
      "Nails, ears, teeth, paw pads, hygiene areas these need professional tools and safe techniques. We clean what home grooming usually misses.",
  },
  {
    title: "Less Stress for You & Your Pet",
    description:
      "Struggling at home hurts your bond. Our trained groomers calm anxious pets and finish faster—with care, not force.",
  },
];

const WHY_CHOOSE_GROOMING = [
  {
    title: "Calm, gentle handling",
    description:
      "We take our time with each pet and work at their pace, so grooming feels easier and less stressful.",
  },
  {
    title: "Clean, quiet space",
    description:
      "The space stays calm and tidy, which helps pets settle in and stay relaxed during their session.",
  },
  {
    title: "You can watch on CCTV",
    description:
      "You can sit back and watch your pet’s grooming on the screen, so you always know how they are being treated.",
  },
];

const QUICK_SERVICES_LIST = [
  {
    service: "Sanitary Trim",
    included: "Trimming fur on the belly, underpads, anal area, and around the eyes",
    price: "Rs 500/-",
  },
  {
    service: "Hair Cut & Styling",
    included: "For long coat dogs. Bath and blow-dry included.",
    price: "Rs 1350/-",
  },
  {
    service: "Quick service 1",
    included: "Cleaning of ears, eyes, teeth, and nail clipping",
    price: "Rs 400/-",
  },
  {
    service: "Quick service 2",
    included: "Cleaning ears, eyes, teeth wipes, face trim & nail clipping",
    price: "Rs 1000/-",
  },
  {
    service: "Quick service 3",
    included: "Cleaning ears, eyes, teeth wipes, nail clipping & sanitary trim",
    price: "Rs 1000/-",
  },
];

export default function PetGroomingPage() {
  return (
    <div>
      {/* Dark Photo Hero Banner (Centered) */}
      <section
        className="relative flex min-h-[280px] items-center justify-center bg-cover bg-center py-16 text-center lg:min-h-[340px]"
        style={{
          backgroundImage:
            "url('/wp-content/uploads/2026/05/IMG-20260505-WA0058-2.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/55" />
        <div className="p6-section-px relative z-10 w-full text-center text-white">
          <div className="font-heading text-[14px] font-medium text-[#FBCBA4]">
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <span>/</span>
            <span>Pet Grooming</span>
          </div>
          <h2 className="mt-2 font-heading text-[36px] font-medium leading-[1.13] text-white sm:text-[47px] sm:leading-[53.11px]">
            Pet Grooming
          </h2>
        </div>
      </section>

      {/* Intro Section: Left #A3342D Card + Right Centered Details */}
      <section className="bg-white py-[55px] lg:py-[90px]">
        <div className="p6-section-px grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Accent Card */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[16px] bg-[#A3342D] p-8 text-center text-white shadow-sm">
              <a
                href={SITE_INFO.bookingHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-[6px] bg-white px-6 py-3 font-heading text-[16px] font-medium text-[#A3342D] transition-colors hover:bg-[#F1E8DB]"
              >
                Book Appointment
              </a>
              <p className="mt-6 font-heading text-[14px] uppercase tracking-[1px] text-[#FBCBA4]">
                Services from
              </p>
              <p className="mt-2 font-heading text-[47px] font-medium leading-none text-white">
                ₹250
              </p>
              <div className="mt-6 overflow-hidden rounded-[12px]">
                <img
                  src="/wp-content/uploads/2026/02/DSC09245-copy1-scaled-e1772072588477.jpg"
                  alt="Dog receiving gentle spa grooming at Pawparazzi"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="text-center lg:col-span-7">
            <h3 className="font-heading text-[28px] font-medium leading-[1.2] text-[#A3342D] sm:text-[35px] sm:leading-[40.25px]">
              All-Inclusive Pet Grooming &amp; Spa Services in Hyderabad
            </h3>
            <p className="mt-4 font-sans text-[16px] leading-[26px] text-[#86898C]">
              Matted fur? Overgrown nails? Bad odour? Bring your pet in and take
              home a cleaner, happier, pampered fur-baby! No hidden charges. No
              rushed sessions. No stress.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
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
            <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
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
        </div>
      </section>

      {/* Transformations */}
      <TransformationsGallery heading="Real Pets from Madhapur. Real Transformations." />

      {/* 7-Step Grooming Coverage (Portrait 2:3 Cards) */}
      <section className="bg-white py-[60px] lg:py-[90px]">
        <div className="p6-section-px">
          <div className="text-center">
            <h2 className="font-heading text-[31px] font-medium leading-[1.13] text-[#A3342D] sm:text-[47px] sm:leading-[53.11px]">
              What Every Grooming Session Covers
            </h2>
            <p className="mx-auto mt-4 max-w-[900px] font-sans text-[15px] leading-[24.375px] text-[#86898C] md:text-[16px] md:leading-[26px]">
              Home baths may help with smell nice but professional grooming
              helps your pet feel better. At Pawparazzi, grooming is about skin
              health, coat care, comfort, and calm. From proper bathing and
              drying to gentle detangling, nail care, and ear cleaning, each
              step helps keep your pet comfortable and well cared for. Your pet
              deserves more than just being clean. They deserve to feel good
              too.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-[30px] sm:grid-cols-2 lg:grid-cols-4">
            {GROOMING_SESSION_STEPS.map((step) => (
              <div
                key={step.title}
                className="overflow-hidden rounded-[12px] border border-[#E5E5DC] bg-white"
              >
                <div className="aspect-[2/3] overflow-hidden bg-[#F1E8DB]">
                  <img
                    src={step.image}
                    alt={step.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <h4 className="font-heading text-[20px] font-medium leading-[26px] text-[#A3342D]">
                    {step.title}
                  </h4>
                  <p className="mt-2 font-sans text-[15px] leading-[24px] text-[#86898C]">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Professional Grooming (4 Columns in 1 Row) + Stats */}
      <section className="bg-[#F9F9F1] py-[60px] lg:py-[90px]">
        <div className="p6-section-px">
          <div className="text-center">
            <h2 className="font-heading text-[31px] font-medium leading-[1.13] text-[#A3342D] sm:text-[47px] sm:leading-[53.11px]">
              Why Your Pet Needs Professional Grooming
            </h2>
            <p className="mx-auto mt-4 max-w-[920px] font-sans text-[15px] leading-[24.375px] text-[#86898C] md:text-[16px] md:leading-[26px]">
              Home baths may help your pet smell nice, but professional grooming
              helps your pet feel better. At Pawparazzi, our pet grooming
              services in Hyderabad focus on skin health, coat care, comfort,
              and calm. As a trusted destination for pet grooming in Hyderabad,
              we provide proper bathing and drying, gentle detangling, nail
              care, and ear cleaning, with every step designed to keep your pet
              comfortable and well cared for. Your pet deserves more than just
              being clean—they deserve to feel good too.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_GROOMING.map((w) => (
              <div
                key={w.title}
                className="rounded-[16px] border border-[#E5E5DC] bg-white p-6"
              >
                <h6 className="font-heading text-[19px] font-medium leading-[24px] text-[#A3342D]">
                  {w.title}
                </h6>
                <p className="mt-3 font-sans text-[15px] leading-[24px] text-[#86898C]">
                  {w.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 grid grid-cols-2 gap-8 lg:grid-cols-4">
            <AnimatedCounter target={2} suffix="" label="Locations" />
            <AnimatedCounter target={8} suffix="+" label="Years" />
            <AnimatedCounter target={10000} suffix="+" label="Pets Served" />
            <AnimatedCounter target={100} suffix="%" label="Pet Safe Products" />
          </div>
        </div>
      </section>

      {/* Full Grooming Pricing Cards (#A3342D Headers + Avail Now + 5th Card + Quick Services) */}
      <section className="bg-white py-[60px] lg:py-[100px]">
        <div className="p6-section-px">
          <div className="text-center">
            <h6 className="font-heading text-[14px] font-medium uppercase leading-[14px] tracking-[1px] text-[#A3342D]">
              SERVICES &amp; PRICING
            </h6>
            <h1 className="mx-auto mt-3 max-w-[920px] font-heading text-[36px] font-medium leading-[1.1] tracking-[-0.02em] text-[#A3342D] lg:text-[57px] lg:leading-[62.985px]">
              Check Our Full Pet Grooming Packages
            </h1>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SINGLE_SESSION_PACKAGES.map((pkg) => (
              <div
                key={pkg.size}
                className="flex flex-col justify-between overflow-hidden rounded-[16px] border-[0.5px] border-[#86898C] bg-white"
              >
                <div>
                  <div className="bg-[#A3342D] px-6 py-7 text-white">
                    <p className="font-heading text-[19px] font-medium">{pkg.size}</p>
                    <p className="mt-1 font-sans text-[13px] text-[#FBCBA4]">
                      {pkg.weight}
                    </p>
                    <h4 className="mt-4 font-heading text-[42px] font-medium leading-none text-white lg:text-[48px]">
                      {pkg.price}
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
                <div className="px-6 pb-6">
                  <a
                    href={SITE_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full rounded-[6px] bg-[#A3342D] py-3 text-center font-heading text-[16px] font-medium text-white transition-colors hover:bg-[#911B13]"
                  >
                    Avail Now
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* 5th Full-Width #A3342D Card: Hair Cut and Styling */}
          <div className="mt-8 overflow-hidden rounded-[16px] bg-[#A3342D] p-8 text-white">
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div>
                <h3 className="font-heading text-[28px] font-medium text-white sm:text-[35px]">
                  Hair Cut and Styling
                </h3>
                <p className="mt-2 font-heading text-[36px] font-medium leading-none text-white sm:text-[42px]">
                  ₹ 1350
                </p>
                <p className="mt-3 max-w-[740px] font-sans text-[15px] leading-[24px] text-white/95">
                  The cut and style depend on the condition of the coat. All
                  haircuts are followed by a bath and blow-dry.
                  <br />
                  Additional charges for these services are listed separately.
                </p>
              </div>
              <a
                href={SITE_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 rounded-[6px] bg-white px-7 py-3 font-heading text-[16px] font-medium text-[#A3342D] transition-colors hover:bg-[#F1E8DB]"
              >
                Avail Now
              </a>
            </div>
          </div>

          {/* Full-Width Quick Services */}
          <div className="mt-12 rounded-[16px] border-[0.5px] border-[#86898C] bg-white p-6 md:p-8">
            <h3 className="font-heading text-[28px] font-medium leading-[34px] text-[#A3342D] sm:text-[35px]">
              Quick Services
            </h3>
            <div className="mt-5 divide-y divide-[#86898C]">
              {QUICK_SERVICES_LIST.map((s) => (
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
            <div className="mt-4 border-t border-[#86898C] pt-5 text-center">
              <h6 className="font-heading text-[16px] font-medium text-[#A3342D] md:text-[19px]">
                De-Matting &amp; De-Shedding services are available
              </h6>
              <a
                href={SITE_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block font-heading text-[17px] font-medium text-[#A3342D] underline underline-offset-4 hover:text-[#911B13]"
              >
                Enquire Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Dark "Give Your Pet the Care They Deserve" Photo Banner */}
      <section
        className="relative flex min-h-[380px] items-center justify-center bg-cover bg-center py-20 lg:min-h-[564px]"
        style={{
          backgroundImage:
            "url('/wp-content/uploads/2026/02/DSC08575-copy-scaled.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/55" />
        <div className="p6-section-px relative z-10 text-center">
          <h2 className="font-heading text-[31px] font-medium leading-[1.13] text-white sm:text-[47px] sm:leading-[53.11px]">
            Give Your Pet the Care They Deserve
          </h2>
        </div>
      </section>

      {/* WHY PAWPARAZZI? / Why Pet Parents Choose Pawparazzi */}
      <section className="bg-[#F9F9F1] py-[60px] lg:py-[90px]">
        <div className="p6-section-px">
          <div className="text-center">
            <h6 className="font-heading text-[14px] font-medium uppercase tracking-[1px] text-[#A3342D]">
              WHY PAWPARAZZI?
            </h6>
            <h2 className="mt-3 font-heading text-[31px] font-medium leading-[1.13] text-[#A3342D] sm:text-[47px] sm:leading-[53.11px]">
              Why Pet Parents Choose Pawparazzi
            </h2>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {WHY_CHOOSE_GROOMING.map((card) => (
              <div
                key={card.title}
                className="rounded-[16px] border border-[#E5E5DC] bg-white p-7"
              >
                <h5 className="font-heading text-[21px] font-medium text-[#A3342D]">
                  {card.title}
                </h5>
                <p className="mt-3 font-sans text-[15px] leading-[24px] text-[#86898C]">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TeamSection
        heading="More Than a Pet Spa – We’re Pet Parents Too"
        closingNote="When you bring your pet to Pawparazzi Madhapur, you’re trusting fellow pet parents."
      />

      <ReviewsSection
        eyebrow="WHAT PET PARENTS SAY"
        heading="Trusted Across Hyderabad"
      />

      {/* Find Pawparazzi Near You (Stacked Rows) */}
      <section className="bg-white py-[55px] lg:py-[80px]">
        <div className="p6-section-px">
          <h1 className="text-center font-heading text-[36px] font-medium leading-[1.1] tracking-[-0.02em] text-[#A3342D] lg:text-left lg:text-[57px] lg:leading-[62.985px]">
            Find Pawparazzi Near You
          </h1>
          <div className="mt-10 divide-y divide-[#86898C] border-t border-b border-[#86898C]">
            {LOCATIONS.slice(0, 2).map((loc) => (
              <div
                key={loc.slug}
                className="flex flex-col justify-between gap-4 py-8 lg:flex-row lg:items-center"
              >
                <h3 className="font-heading text-[26px] font-medium text-black lg:w-[220px] lg:text-[35px]">
                  {loc.name}
                </h3>
                <p className="font-sans text-[15px] leading-[24px] text-black lg:max-w-[420px]">
                  {loc.address}
                </p>
                <a
                  href={SITE_INFO.phoneHref}
                  className="font-heading text-[16px] font-medium text-black hover:text-[#A3342D]"
                >
                  {loc.phone}
                </a>
                <div>
                  <a
                    href={loc.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block rounded-[6px] bg-[#A3342D] px-6 py-2.5 font-heading text-[15px] font-medium text-white hover:bg-[#911B13]"
                  >
                    Get Directions
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Grooming FAQs */}
      <section className="bg-white py-[60px] lg:py-[90px]">
        <div className="p6-section-px">
          <h2 className="mb-8 text-center font-heading text-[31px] font-medium text-[#A3342D] sm:text-[47px]">
            Frequently Asked Questions
          </h2>
          <FaqAccordion items={GROOMING_FAQS} />
        </div>
      </section>

      {/* Split CTA Banner */}
      <section className="bg-[#F1E8DB] py-[55px] lg:py-[80px]">
        <div className="p6-section-px grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="overflow-hidden rounded-[16px] lg:col-span-5">
            <img
              src="/wp-content/uploads/elementor/thumbs/IMG_2637-scaled-rnwuin15hp58ijctbtekel0i23tvdl5xcfo0s2u1zc.jpg"
              alt="Calm groomed pet at Pawparazzi"
              className="w-full rounded-[16px] object-cover"
            />
          </div>
          <div className="lg:col-span-7">
            <h2 className="font-heading text-[31px] font-medium leading-[1.13] text-[#A3342D] sm:text-[47px] sm:leading-[53.11px]">
              Ready to give your pet a cleaner, calmer grooming experience?
            </h2>
            <p className="mt-4 font-sans text-[16px] leading-[26px] text-black">
              No stress. No hidden charges. Just visible results.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded-[6px] border border-[#A3342D] bg-white px-6 py-3 font-heading text-[16px] font-medium text-[#A3342D] hover:bg-[#A3342D] hover:text-white"
              >
                <Phone className="h-4 w-4" />
                98496 99511
              </a>
              <a
                href={SITE_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-[6px] bg-[#A3342D] px-7 py-3 font-heading text-[16px] font-medium text-white hover:bg-[#911B13]"
              >
                Book Appointment
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
