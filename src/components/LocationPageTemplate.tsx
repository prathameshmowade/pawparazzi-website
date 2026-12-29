import Link from "next/link";
import { Check, MapPin, Phone, ShieldCheck, Sparkles, HeartHandshake } from "lucide-react";
import { SITE_INFO } from "@/data/site";
import { TeamSection } from "./TeamSection";
import { TransformationsGallery } from "./TransformationsGallery";
import { ReviewsSection } from "./ReviewsSection";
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
}

export function LocationPageTemplate({ data }: { data: LocationPageData }) {
  return (
    <div>
      {/* Hero */}
      <section className="bg-brand-cream py-16 sm:py-20">
        <div className="mx-auto grid max-w-[1290px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-7">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.15em] text-brand-primary">
              {data.eyebrow}
            </p>
            <h1 className="mt-3 font-heading text-3xl font-bold leading-tight text-brand-primary sm:text-5xl">
              {data.h1}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-neutral-800 sm:text-lg">
              {data.introParagraph}
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              {data.highlights.map((h) => (
                <span
                  key={h}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 font-heading text-xs font-semibold text-black shadow-sm"
                >
                  <Check className="h-3.5 w-3.5 text-brand-primary" />
                  {h}
                </span>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {data.perks.map((perk) => (
                <div
                  key={perk}
                  className="flex items-center gap-2 text-xs font-medium text-neutral-800 sm:text-sm"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-primary" />
                  {perk}
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={SITE_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-brand-primary px-7 py-3.5 font-heading text-sm font-semibold text-white transition-colors hover:bg-brand-hover sm:text-base"
              >
                Book Appointment
              </a>
              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded-full border border-brand-primary px-6 py-3.5 font-heading text-sm font-semibold text-brand-primary transition-colors hover:bg-brand-primary hover:text-white"
              >
                <Phone className="h-4 w-4" />
                {SITE_INFO.phoneDisplay}
              </a>
              {data.mapUrl && (
                <a
                  href={data.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-heading text-sm font-semibold text-black underline underline-offset-4 hover:text-brand-primary"
                >
                  <MapPin className="h-4 w-4 text-brand-primary" />
                  Get Directions
                </a>
              )}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-brand-border bg-white p-6 shadow-md">
              <img
                src="/wp-content/uploads/2026/02/Pawparazzi-Brand-Shot-min.jpg"
                alt={data.h1}
                className="aspect-[4/3] w-full rounded-2xl object-cover"
              />
              <div className="mt-5 flex items-center justify-between rounded-2xl bg-brand-cream-soft p-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand-muted">
                    Services starting from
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
                  Book Slot
                </a>
              </div>
              {data.address && (
                <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-brand-slate">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
                  {data.address}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Why Pet Parents Choose Us */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1290px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-3xl">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">
              {data.whyEyebrow}
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-black sm:text-4xl">
              {data.whyHeading}
            </h2>
            <p className="mt-2 font-heading text-lg font-medium text-brand-slate">
              {data.whySubheading}
            </p>
            <p className="mt-4 text-base leading-relaxed text-brand-muted">
              {data.whyIntro}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {data.whyCards.map((card) => (
              <div
                key={card.title}
                className="rounded-2xl border border-brand-border bg-brand-cream-soft/60 p-7"
              >
                <h3 className="font-heading text-xl font-bold text-black">
                  {card.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-brand-slate sm:text-base">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Complete Pet Care Under One Roof */}
      <section className="bg-brand-cream-soft py-16 sm:py-20">
        <div className="mx-auto max-w-[1290px] px-4 sm:px-6 lg:px-10">
          <div className="text-center">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">
              {data.servicesEyebrow}
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-black sm:text-4xl">
              {data.servicesHeading}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {data.services.map((svc) => (
              <Link
                key={svc.title}
                href={svc.href}
                className="group overflow-hidden rounded-2xl border border-brand-border bg-white shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="aspect-[4/3] overflow-hidden bg-brand-cream">
                  <img
                    src={svc.image}
                    alt={svc.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-xl font-bold text-black group-hover:text-brand-primary">
                    {svc.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-brand-slate">
                    {svc.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Pawparazzi Is Different + What Every Visit Includes */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1290px] px-4 sm:px-6 lg:px-10">
          <div className="text-center">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">
              {data.diffEyebrow}
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-black sm:text-4xl">
              {data.diffHeading}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-brand-border p-7">
              <HeartHandshake className="h-8 w-8 text-brand-primary" />
              <h3 className="mt-4 font-heading text-lg font-bold text-black">
                Experienced Professionals, Not Quick Fixes
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-slate">
                We’re trained in calm, loving ways of handling your pet instead of forceful measures. Your pet is in safe hands — even if they’re nervous, energetic, or shy.
              </p>
            </div>
            <div className="rounded-2xl border border-brand-border p-7">
              <ShieldCheck className="h-8 w-8 text-brand-primary" />
              <h3 className="mt-4 font-heading text-lg font-bold text-black">
                Pet-Safe Products Only
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-slate">
                No harsh chemicals. Only vet-approved, pH-balanced, hypoallergenic products for grooming and spa treatments.
              </p>
            </div>
            <div className="rounded-2xl border border-brand-border p-7">
              <Sparkles className="h-8 w-8 text-brand-primary" />
              <h3 className="mt-4 font-heading text-lg font-bold text-black">
                Designed for Relaxation
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-slate">
                Calm music, clean space, and one-on-one attention. Pets relax here — they don’t panic.
              </p>
            </div>
          </div>

          <div className="mt-16 rounded-3xl bg-brand-cream p-8 sm:p-12">
            <div className="text-center">
              <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">
                {data.includesEyebrow}
              </p>
              <h2 className="mt-2 font-heading text-2xl font-bold text-black sm:text-3xl">
                {data.includesHeading}
              </h2>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="rounded-2xl bg-white p-6">
                <h3 className="font-heading text-lg font-bold text-black">
                  Personal Health Check
                </h3>
                <p className="mt-2 text-sm text-brand-slate">
                  Quick checks of skin, ears, paws, coat, and mobility before each service.
                </p>
              </div>
              <div className="rounded-2xl bg-white p-6">
                <h3 className="font-heading text-lg font-bold text-black">
                  Professional-Grade Care
                </h3>
                <p className="mt-2 text-sm text-brand-slate">
                  From grooming tools to spa products to your retail experience — everything is premium, only the best for your pet!
                </p>
              </div>
              <div className="rounded-2xl bg-white p-6">
                <h3 className="font-heading text-lg font-bold text-black">
                  Aftercare Support
                </h3>
                <p className="mt-2 text-sm text-brand-slate">
                  Simple tips to maintain results at home between visits.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <TeamSection
        heading={data.teamHeading}
        closingNote={data.teamClosing}
      />

      <TransformationsGallery heading={data.resultsHeading} />

      <ReviewsSection eyebrow={data.reviewsEyebrow} heading={data.reviewsHeading} />

      <BookingCtaBanner />
    </div>
  );
}
