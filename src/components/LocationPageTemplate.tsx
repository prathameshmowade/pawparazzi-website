import Link from "next/link";
import { Check, MapPin, Phone } from "lucide-react";
import { SITE_INFO, TEAM_MEMBERS } from "@/data/site";
import { TeamSection } from "./TeamSection";
import { TransformationsGallery } from "./TransformationsGallery";
import { InstagramFeed } from "./InstagramFeed";
import { ReviewsSection } from "./ReviewsSection";
import { FaqAccordion, type FaqItem } from "./FaqAccordion";

export interface LocationStudioCard {
  title: string;
  perks: string[];
  visitLabel: string;
  address: string;
  hours: string;
  phone: string;
}

export interface LocationPageData {
  eyebrow: string;
  eyebrowLine2?: string;
  h1: string;
  introParagraph: string;
  highlights: string[];
  perks: string[];
  whyEyebrow: string;
  whyHeading: string;
  whySubheading: string;
  whyIntro: string;
  whyCards: { title: string; description: string }[];
  servicesEyebrow: string;
  servicesHeading: string;
  services: { title: string; description: string; image: string; href: string }[];
  diffEyebrow: string;
  diffHeading: string;
  diffCards?: { title: string; description: string }[];
  includesEyebrow: string;
  includesHeading: string;
  teamHeading: string;
  teamClosing: string;
  teamMembers?: typeof TEAM_MEMBERS;
  showTransformations?: boolean;
  resultsHeading: string;
  showInstagram?: boolean;
  reviewsEyebrow: string;
  reviewsHeading: string;
  studioCard: LocationStudioCard;
  faqs: FaqItem[];
  ctaHeading: string;
  ctaSubtitle: string;
  address?: string;
  mapUrl?: string;
  heroImage?: string;
}

const DEFAULT_DIFF_CARDS = [
  {
    title: "Experienced Professionals, Not Quick Fixes",
    description:
      "Every pet receives calm, attentive grooming and spa care from trained professionals who understand coat types, anxiety cues, and safe handling.",
  },
  {
    title: "Pet-Safe Products Only",
    description:
      "We use gentle, vet-approved shampoos, conditioners, and natural botanical blends — never harsh chemicals or human formulations.",
  },
  {
    title: "Designed for Relaxation",
    description:
      "Quiet spaces, zero rushing, live CCTV visibility, and patient care help shy, nervous, and senior pets feel safe from start to finish.",
  },
];

export function LocationPageTemplate({ data }: { data: LocationPageData }) {
  const heroBg =
    data.heroImage || "/wp-content/uploads/2026/02/KOM08256-copy-min-scaled.jpg";
  const diffCards = data.diffCards || DEFAULT_DIFF_CARDS;
  const showTransformations = data.showTransformations !== false;
  const showInstagram = data.showInstagram !== false;

  return (
    <div>
      {/* Dark Photo Hero: Left #A3342D Book Card + Right Location Intro */}
      <section
        className="relative bg-cover bg-center py-16 lg:py-24"
        style={{ backgroundImage: `url('${heroBg}')` }}
      >
        <div className="absolute inset-0 bg-black/60" />
        <div className="p6-section-px relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:order-1 lg:col-span-4">
            <div className="rounded-[16px] bg-[#A3342D] p-7 text-center text-white shadow-lg">
              <a
                href={SITE_INFO.bookingHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block w-full rounded-[6px] bg-white py-3 text-center font-heading text-[16px] font-medium text-[#A3342D] hover:bg-[#F1E8DB]"
              >
                Book Appointment
              </a>
              <p className="mt-5 font-heading text-[13px] font-medium uppercase tracking-[1px] text-[#FBCBA4]">
                Services from
              </p>
              <p className="mt-1 font-heading text-[47px] font-medium leading-none text-white">
                ₹250
              </p>
              {data.address && (
                <p className="mt-5 flex items-start justify-center gap-2 text-left font-sans text-[14px] leading-[22px] text-white/90">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FBCBA4]" />
                  <span>{data.address}</span>
                </p>
              )}
            </div>
          </div>

          <div className="lg:order-2 lg:col-span-8">
            <p className="font-heading text-[14px] font-medium uppercase tracking-[1px] text-[#FBCBA4]">
              {data.eyebrow}
            </p>
            {data.eyebrowLine2 && (
              <p className="mt-1.5 font-heading text-[13px] font-medium uppercase tracking-[1px] text-white/90">
                {data.eyebrowLine2}
              </p>
            )}
            <h1 className="mt-3 font-heading text-[36px] font-semibold leading-[1.08] tracking-[-0.02em] text-white xl:text-[57px]">
              {data.h1}
            </h1>
            <p className="mt-5 max-w-[700px] font-sans text-[16px] leading-[26px] text-white/90">
              {data.introParagraph}
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              {data.highlights.map((h) => (
                <span
                  key={h}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 font-heading text-[13px] font-medium text-black"
                >
                  <Check className="h-3.5 w-3.5 text-[#A3342D]" />
                  {h}
                </span>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {data.perks.map((perk) => (
                <div
                  key={perk}
                  className="flex items-center gap-2 font-sans text-[14px] text-white/90"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FBCBA4]" />
                  {perk}
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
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
                className="inline-flex items-center gap-2 rounded-[6px] border border-white px-[22px] py-[12px] font-heading text-[15px] font-medium text-white hover:bg-white hover:text-black"
              >
                <Phone className="h-4 w-4" />
                {SITE_INFO.phoneDisplay}
              </a>
              {data.mapUrl && (
                <a
                  href={data.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-heading text-[15px] font-medium text-[#FBCBA4] underline underline-offset-4"
                >
                  <MapPin className="h-4 w-4" />
                  Get Directions
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Why Pet Parents Choose Us (Centered Heading) */}
      <section className="bg-white py-[60px] lg:py-[100px]">
        <div className="p6-section-px">
          <div className="text-center">
            <p className="font-heading text-[14px] font-medium uppercase tracking-[1px] text-[#A3342D]">
              {data.whyEyebrow}
            </p>
            <h2 className="mx-auto mt-3 max-w-[880px] font-heading text-[31px] font-medium leading-[1.13] text-[#A3342D] sm:text-[47px] sm:leading-[53.11px]">
              {data.whyHeading}
            </h2>
            <p className="mt-3 font-heading text-[19px] font-medium text-black">
              {data.whySubheading}
            </p>
            <p className="mx-auto mt-3 max-w-[780px] font-sans text-[16px] leading-[26px] text-[#86898C]">
              {data.whyIntro}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-[30px] md:grid-cols-2">
            {data.whyCards.map((card) => (
              <div
                key={card.title}
                className="rounded-[16px] border border-[#E5E5DC] bg-[#F9F9F1] p-7"
              >
                <h3 className="font-heading text-[24px] font-medium leading-[30px] text-black">
                  {card.title}
                </h3>
                <p className="mt-3 font-sans text-[16px] leading-[26px] text-[#86898C]">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Under One Roof */}
      <section className="bg-[#F9F9F1] py-[60px] lg:py-[90px]">
        <div className="p6-section-px">
          <div className="text-center">
            <p className="font-heading text-[14px] font-medium uppercase tracking-[1px] text-[#A3342D]">
              {data.servicesEyebrow}
            </p>
            <h2 className="mt-3 font-heading text-[31px] font-medium leading-[1.13] text-[#A3342D] sm:text-[47px] sm:leading-[53.11px]">
              {data.servicesHeading}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-[30px] md:grid-cols-3">
            {data.services.map((svc) => (
              <Link
                key={svc.title}
                href={svc.href}
                className="group overflow-hidden rounded-[16px] border border-[#E5E5DC] bg-white"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#F1E8DB]">
                  <img
                    src={svc.image}
                    alt={svc.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-[23px] font-medium text-[#A3342D]">
                    {svc.title}
                  </h3>
                  <p className="mt-2 font-sans text-[16px] leading-[26px] text-[#86898C]">
                    {svc.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Pawparazzi [Location] Is Different (3 Cards) */}
      <section className="bg-[#F1E8DB] py-[60px] lg:py-[90px]">
        <div className="p6-section-px">
          <div className="text-center">
            <p className="font-heading text-[14px] font-medium uppercase tracking-[1px] text-[#A3342D]">
              {data.diffEyebrow}
            </p>
            <h2 className="mt-3 font-heading text-[31px] font-medium leading-[1.13] text-[#A3342D] sm:text-[47px] sm:leading-[53.11px]">
              {data.diffHeading}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-[30px] md:grid-cols-3">
            {diffCards.map((card) => (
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

      {/* What Every Visit Includes (3-col dark headers) */}
      <section className="bg-white py-[60px] lg:py-[90px]">
        <div className="p6-section-px">
          <div className="text-center">
            <p className="font-heading text-[14px] font-medium uppercase tracking-[1px] text-[#A3342D]">
              {data.includesEyebrow}
            </p>
            <h2 className="mt-3 font-heading text-[31px] font-medium leading-[1.13] text-[#A3342D] sm:text-[47px] sm:leading-[53.11px]">
              {data.includesHeading}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-[30px] md:grid-cols-3">
            {[
              {
                title: "Personal Health Check",
                desc: "Quick checks of skin, ears, paws, coat, and mobility before each service.",
              },
              {
                title: "Professional Grade Care",
                desc: "From grooming tools to spa products to your retail experience — everything is premium, only the best for your pet!",
              },
              {
                title: "Aftercare Support",
                desc: "Simple tips to maintain results at home between visits.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="overflow-hidden rounded-[16px] border border-[#E5E5DC] bg-white"
              >
                <div className="bg-[#A3342D] px-6 py-5">
                  <h3 className="font-heading text-[28px] font-medium leading-[34px] text-white lg:text-[32px]">
                    {item.title}
                  </h3>
                </div>
                <p className="p-6 font-sans text-[16px] leading-[26px] text-[#86898C]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TeamSection
        heading={data.teamHeading}
        closingNote={data.teamClosing}
        members={data.teamMembers}
      />

      {showTransformations && (
        <TransformationsGallery heading={data.resultsHeading} />
      )}

      {showInstagram && (
        <section className="bg-white py-[50px] xl:py-[5vw]">
          <div className="p6-section-px">
            <div className="text-center">
              <p className="font-sans text-[15px] font-normal leading-[24px] text-[#A3342D] md:text-[16px] md:leading-[26px]">
                Real pets. Real transformations. Real smiles.
              </p>
              <h2 className="mb-[30px] mt-2 font-heading text-[31px] font-medium leading-[1.13] text-[#A3342D] sm:mb-[40px] sm:text-[47px] sm:leading-[53.11px] xl:mb-[55px]">
                Our Little Moments at Pawparazzi
              </h2>
            </div>

            <InstagramFeed />

            <h6 className="mt-6 text-center font-heading text-[15px] font-medium leading-[24px] text-black md:text-[19px] md:leading-[28px]">
              Want your pet featured here?
              <br />
              <a
                href={SITE_INFO.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#A3342D] underline underline-offset-4"
              >
                Tag us {SITE_INFO.instagramHandle}
              </a>
            </h6>
          </div>
        </section>
      )}

      <ReviewsSection eyebrow={data.reviewsEyebrow} heading={data.reviewsHeading} />

      {/* Studio Visit Card */}
      <section className="bg-[#F9F9F1] py-[55px] lg:py-[80px]">
        <div className="p6-section-px">
          <div className="rounded-[16px] border border-[#E5E5DC] bg-white p-7 md:p-10">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h3 className="font-heading text-[26px] font-medium leading-[1.2] text-[#A3342D] sm:text-[32px]">
                  {data.studioCard.title}
                </h3>
                <ul className="mt-4 space-y-2.5 font-sans text-[15px] leading-[24px] text-black">
                  {data.studioCard.perks.map((p) => (
                    <li key={p} className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 shrink-0 text-[#A3342D]" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-[12px] bg-[#F1E8DB] p-6 lg:col-span-5">
                <p className="font-heading text-[13px] font-medium uppercase tracking-[1px] text-[#A3342D]">
                  {data.studioCard.visitLabel}
                </p>
                <p className="mt-2 font-sans text-[15px] leading-[24px] text-black">
                  {data.studioCard.address}
                </p>
                <p className="mt-2 font-sans text-[15px] font-medium text-black">
                  {data.studioCard.hours}
                </p>
                <a
                  href={SITE_INFO.phoneHref}
                  className="mt-3 inline-flex items-center gap-2 font-heading text-[16px] font-medium text-[#A3342D] hover:underline"
                >
                  <Phone className="h-4 w-4" />
                  {data.studioCard.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Location FAQs */}
      <section className="bg-white py-[60px]">
        <div className="p6-section-px">
          <h2 className="mb-8 text-center font-heading text-[31px] font-medium text-[#A3342D] sm:text-[47px]">
            Frequently Asked Questions
          </h2>
          <FaqAccordion items={data.faqs} />
        </div>
      </section>

      {/* Location-Specific Dark Photo CTA Banner */}
      <section
        className="relative flex min-h-[325px] w-full items-center justify-center bg-cover bg-center py-12 md:min-h-[420px] xl:min-h-[38vw]"
        style={{
          backgroundImage: "url('/wp-content/uploads/2026/02/KOM07935-copy-scaled-e1772065865713.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/55" />
        <div className="p6-section-px relative z-10 text-center text-white">
          <h2 className="mx-auto max-w-[920px] font-heading text-[26px] font-medium leading-[1.15] text-white sm:text-[47px] sm:leading-[53.11px]">
            {data.ctaHeading}
          </h2>
          <p className="mx-auto mt-4 max-w-[700px] font-sans text-[16px] leading-[26px] text-white/95 md:text-[18px]">
            {data.ctaSubtitle}
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <a
              href={SITE_INFO.phoneHref}
              className="inline-flex items-center gap-2 rounded-[10px] border border-white bg-transparent px-6 py-[14px] font-heading text-[16px] font-medium text-white hover:bg-white hover:text-black"
            >
              <Phone className="h-4 w-4" />
              98496 99511
            </a>
            <a
              href={SITE_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-[10px] bg-[#A3342D] px-[32px] py-[14px] font-heading text-[16px] font-medium leading-[19px] text-white transition-colors hover:bg-[#911B13]"
            >
              Book Appointment
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
