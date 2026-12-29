import Link from "next/link";
import { Check, MapPin, Phone } from "lucide-react";
import { SITE_INFO } from "@/data/site";
import { TeamSection } from "./TeamSection";
import { TransformationsGallery } from "./TransformationsGallery";
import { ReviewsSection } from "./ReviewsSection";
import { FaqAccordion } from "./FaqAccordion";
import { BookingCtaBanner } from "./BookingCtaBanner";

export interface LocationPageData {
  eyebrow: string;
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
  includesEyebrow: string;
  includesHeading: string;
  teamHeading: string;
  teamClosing: string;
  resultsHeading: string;
  reviewsEyebrow: string;
  reviewsHeading: string;
  address?: string;
  mapUrl?: string;
  heroImage?: string;
}

export function LocationPageTemplate({ data }: { data: LocationPageData }) {
  const heroBg =
    data.heroImage || "/wp-content/uploads/2026/02/KOM08256-copy-min-scaled.jpg";

  return (
    <div>
      {/* Dark Photo Hero */}
      <section
        className="relative bg-cover bg-center py-16 lg:py-24"
        style={{ backgroundImage: `url('${heroBg}')` }}
      >
        <div className="absolute inset-0 bg-black/55" />
        <div className="p6-section-px relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="font-heading text-[14px] font-medium uppercase tracking-[1px] text-[#FBCBA4]">
              {data.eyebrow}
            </p>
            <h1 className="mt-3 font-heading text-[36px] font-semibold leading-[1.08] tracking-[-0.02em] text-white xl:text-[64px]">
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

          <div className="lg:col-span-4">
            <div className="rounded-[16px] bg-white p-6 text-black shadow-lg">
              <p className="font-heading text-[12px] font-medium uppercase tracking-[1px] text-[#86898C]">
                Services starting from
              </p>
              <p className="mt-1 font-heading text-[42px] font-medium leading-none text-[#A3342D]">
                ₹250
              </p>
              {data.address && (
                <p className="mt-4 flex items-start gap-2 font-sans text-[14px] leading-[22px] text-[#86898C]">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A3342D]" />
                  {data.address}
                </p>
              )}
              <a
                href={SITE_INFO.bookingHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 block rounded-[6px] bg-[#A3342D] py-3 text-center font-heading text-[15px] font-medium text-white hover:bg-[#911B13]"
              >
                Book Slot
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Why Pet Parents Choose Us */}
      <section className="bg-white py-[60px] lg:py-[100px]">
        <div className="p6-section-px">
          <p className="font-heading text-[14px] font-medium uppercase tracking-[1px] text-[#A3342D]">
            {data.whyEyebrow}
          </p>
          <h2 className="mt-3 max-w-[820px] font-heading text-[31px] font-medium leading-[1.13] text-[#A3342D] sm:text-[47px] sm:leading-[53.11px]">
            {data.whyHeading}
          </h2>
          <p className="mt-3 font-heading text-[19px] font-medium text-black">
            {data.whySubheading}
          </p>
          <p className="mt-3 max-w-[780px] font-sans text-[16px] leading-[26px] text-[#86898C]">
            {data.whyIntro}
          </p>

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
          <p className="font-heading text-[14px] font-medium uppercase tracking-[1px] text-[#A3342D]">
            {data.servicesEyebrow}
          </p>
          <h2 className="mt-3 font-heading text-[31px] font-medium leading-[1.13] text-[#A3342D] sm:text-[47px] sm:leading-[53.11px]">
            {data.servicesHeading}
          </h2>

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

      {/* What Every Visit Includes (3-col dark headers) */}
      <section className="bg-white py-[60px] lg:py-[90px]">
        <div className="p6-section-px">
          <p className="font-heading text-[14px] font-medium uppercase tracking-[1px] text-[#A3342D]">
            {data.includesEyebrow}
          </p>
          <h2 className="mt-3 font-heading text-[31px] font-medium leading-[1.13] text-[#A3342D] sm:text-[47px] sm:leading-[53.11px]">
            {data.includesHeading}
          </h2>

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

      <TeamSection heading={data.teamHeading} closingNote={data.teamClosing} />
      <TransformationsGallery heading={data.resultsHeading} />
      <ReviewsSection eyebrow={data.reviewsEyebrow} heading={data.reviewsHeading} />

      <section className="bg-white py-[60px]">
        <div className="p6-section-px">
          <h2 className="mb-8 text-center font-heading text-[31px] font-medium text-[#A3342D] sm:text-[47px]">
            Frequently Asked Questions
          </h2>
          <FaqAccordion />
        </div>
      </section>

      <BookingCtaBanner />
    </div>
  );
}
