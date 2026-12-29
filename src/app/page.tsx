import Link from "next/link";
import { ArrowRight, Check, MapPin, Phone, Sparkles } from "lucide-react";
import {
  ADD_ONS,
  FULL_GROOMING_INCLUDES,
  HOME_SERVICES,
  LOCATIONS,
  OTHER_SERVICES,
  PRESS_LOGOS,
  SINGLE_SESSION_PACKAGES,
  SITE_INFO,
  STEPS_3,
  TEN_SESSION_PACKAGES,
  WHY_PAWPARAZZI,
} from "@/data/site";
import { TeamSection } from "@/components/TeamSection";
import { TransformationsGallery } from "@/components/TransformationsGallery";
import { ReviewsSection } from "@/components/ReviewsSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { BookingCtaBanner } from "@/components/BookingCtaBanner";

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="overflow-hidden bg-brand-cream pt-10 sm:pt-14">
        <div className="mx-auto grid max-w-[1290px] grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
          <div className="pb-8 lg:col-span-7 lg:pb-16">
            <h1 className="font-heading text-4xl font-bold leading-[1.05] text-brand-primary sm:text-5xl lg:text-[62px]">
              Hyderabad’s Most Loved Pet Supplies Store & Grooming Spa
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-neutral-900 sm:text-lg">
              Pawparazzi is a pet supplies and grooming spa in Hyderabad where pet
              owners (pet parents) can find quality pet products and gentle
              grooming in one place. We treat your fur-baby just as we treat our
              own, with no rushed grooming and simple, thoughtful care.
            </p>

            <ul className="mt-6 space-y-2.5">
              {[
                "10,000+ Happy Pets Served",
                "Certified Pet Care Professionals",
                "100% Pet-Safe Products",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 font-heading text-sm font-semibold text-black sm:text-base"
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-primary text-white">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={SITE_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-brand-primary px-8 py-3.5 font-heading text-base font-semibold text-white transition-colors hover:bg-brand-hover"
              >
                Book Your Pet’s Session
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-2 rounded-full border border-black/20 bg-white/70 px-6 py-3.5 font-heading text-base font-semibold text-black transition-colors hover:bg-white"
              >
                Explore Services
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <img
              src="/wp-content/uploads/2026/03/5-Spa-Day-Goldie-2-768x960.png"
              alt="Happy Golden Retriever at Pawparazzi Grooming Spa"
              className="max-h-[540px] w-auto object-contain"
            />
          </div>
        </div>

        {/* As Featured In Marquee */}
        <div className="border-t border-brand-border bg-white py-6">
          <div className="overflow-hidden">
            <div className="animate-marquee items-center gap-16 px-8">
              {[...PRESS_LOGOS, ...PRESS_LOGOS, ...PRESS_LOGOS].map((logo, idx) => (
                <img
                  key={`${logo.alt}-${idx}`}
                  src={logo.src}
                  alt={logo.alt}
                  className="h-8 w-auto object-contain opacity-80 grayscale transition hover:opacity-100 hover:grayscale-0 sm:h-10"
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Offered */}
      <section id="services" className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1290px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-3xl">
            <h2 className="font-heading text-3xl font-bold text-black sm:text-4xl">
              Pet Services in Hyderabad Offered at Pawparazzi
            </h2>
            <p className="mt-4 text-base leading-relaxed text-brand-slate">
              You don’t have to visit multiple places for quality pet care. At
              Pawparazzi, you can find essential pet products and gentle grooming
              services together on a single trip.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-3">
            {HOME_SERVICES.map((svc) => (
              <div
                key={svc.number}
                className="flex flex-col justify-between rounded-3xl border border-brand-border bg-brand-cream-soft/70 p-8 transition-shadow hover:shadow-md"
              >
                <div>
                  <span className="font-heading text-sm font-bold text-brand-primary">
                    {svc.number}
                  </span>
                  <h3 className="mt-2 font-heading text-2xl font-bold text-black">
                    {svc.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-brand-slate">
                    {svc.description}
                  </p>

                  <p className="mt-6 font-heading text-sm font-bold text-black">
                    {svc.listTitle}
                  </p>
                  <ul className="mt-3 space-y-2">
                    {svc.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm text-neutral-800"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-brand-border pt-4">
                  <p className="text-xs leading-relaxed text-brand-muted">
                    <strong className="text-black">Best For:</strong> {svc.bestFor}
                  </p>
                  <Link
                    href={svc.href}
                    className="mt-4 inline-flex items-center gap-1.5 font-heading text-sm font-semibold text-brand-primary hover:underline"
                  >
                    Learn more
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Results & Moments */}
      <TransformationsGallery />

      {/* 3 Simple Steps */}
      <section className="bg-brand-cream py-16 sm:py-20">
        <div className="mx-auto max-w-[1290px] px-4 sm:px-6 lg:px-10">
          <div className="text-center">
            <h2 className="font-heading text-3xl font-bold text-black sm:text-4xl">
              3 Simple Steps to a Happier Pet
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {STEPS_3.map((item, idx) => (
              <div
                key={item.step}
                className="rounded-3xl bg-white p-8 shadow-sm"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-primary font-heading text-sm font-bold text-white">
                  0{idx + 1}
                </span>
                <h3 className="mt-5 font-heading text-xl font-bold text-black">
                  {item.step}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-brand-slate">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet the People Behind Pawparazzi */}
      <TeamSection />

      {/* Why Pawparazzi */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1290px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-3xl">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">
              WHY PAWPARAZZI
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-black sm:text-4xl">
              Why pet parents across Hyderabad choose professional care
            </h2>
            <p className="mt-3 text-base text-brand-slate">
              Because your pet deserves a spa day just like you!
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_PAWPARAZZI.map((feat) => (
              <div
                key={feat.title}
                className="rounded-2xl border border-brand-border bg-brand-cream-soft/50 p-6"
              >
                <Sparkles className="h-6 w-6 text-brand-primary" />
                <h3 className="mt-4 font-heading text-lg font-bold text-black">
                  {feat.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-slate">
                  {feat.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Grooming Pricing & 10-Session Packages */}
      <section className="bg-brand-cream-soft py-16 sm:py-24">
        <div className="mx-auto max-w-[1290px] px-4 sm:px-6 lg:px-10">
          <div className="text-center">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">
              SERVICES & PRICING
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-black sm:text-4xl">
              Check Our Full Pet Grooming Packages
            </h2>
          </div>

          {/* Single Session Cards */}
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SINGLE_SESSION_PACKAGES.map((pkg) => (
              <div
                key={pkg.size}
                className="flex flex-col justify-between rounded-2xl border border-brand-border bg-white p-6 shadow-sm"
              >
                <div>
                  <h3 className="font-heading text-lg font-bold text-black">
                    {pkg.size}
                  </h3>
                  <p className="text-xs text-brand-muted">{pkg.weight}</p>
                  <p className="mt-4 font-heading text-3xl font-bold text-brand-primary">
                    {pkg.price}
                  </p>
                </div>
                <ul className="mt-5 space-y-2 border-t border-brand-border pt-4 text-xs text-brand-slate">
                  {FULL_GROOMING_INCLUDES.map((inc) => (
                    <li key={inc} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-primary" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* 10-Session Discount + Add-Ons */}
          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="rounded-3xl border border-brand-border bg-white p-7 sm:p-9 lg:col-span-7">
              <h3 className="font-heading text-2xl font-bold text-black">
                Book 10 Sessions At <span className="text-brand-primary">30% Discount</span>
              </h3>
              <div className="mt-6 space-y-5">
                {TEN_SESSION_PACKAGES.map((pack) => (
                  <div key={pack.size}>
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="font-heading text-base font-semibold text-black sm:text-lg">
                        {pack.size}
                      </span>
                      <span className="hidden flex-1 border-b border-dashed border-neutral-300 sm:block" />
                      <span className="font-heading text-base font-bold sm:text-lg">
                        <span className="mr-2 font-normal text-brand-muted line-through">
                          {pack.original}
                        </span>
                        <span className="text-brand-primary">{pack.discounted}</span>
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-brand-muted">{pack.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-3xl border border-brand-border bg-white p-7 sm:p-9 lg:col-span-5">
              <div>
                <h3 className="font-heading text-2xl font-bold text-black">
                  Add Ons
                </h3>
                <div className="mt-6 space-y-4">
                  {ADD_ONS.map((addon) => (
                    <div
                      key={addon.name}
                      className="flex items-center justify-between border-b border-brand-border pb-3 text-sm sm:text-base"
                    >
                      <span className="font-medium text-neutral-800">{addon.name}</span>
                      <span className="font-heading font-bold text-brand-primary">
                        {addon.price}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 rounded-2xl bg-brand-cream p-5">
                <p className="text-sm font-medium text-black">
                  De-Matting & De-Shedding services are also available based on coat condition.
                </p>
                <a
                  href={SITE_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block rounded-full bg-brand-primary px-6 py-2.5 font-heading text-sm font-semibold text-white hover:bg-brand-hover"
                >
                  Enquire Now
                </a>
              </div>
            </div>
          </div>

          {/* Other Services Table */}
          <div className="mt-12 overflow-hidden rounded-3xl border border-brand-border bg-white">
            <div className="border-b border-brand-border px-6 py-5 sm:px-8">
              <h3 className="font-heading text-xl font-bold text-black">
                Other Services
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-brand-cream-soft font-heading text-xs uppercase tracking-wider text-brand-slate">
                  <tr>
                    <th className="px-6 py-3.5 sm:px-8">Service</th>
                    <th className="px-6 py-3.5">What’s Included</th>
                    <th className="px-6 py-3.5 sm:px-8">Price</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-border">
                  {OTHER_SERVICES.map((row) => (
                    <tr key={row.service} className="hover:bg-brand-cream-soft/40">
                      <td className="px-6 py-4 font-heading font-semibold text-black sm:px-8">
                        {row.service}
                      </td>
                      <td className="px-6 py-4 text-brand-slate">{row.included}</td>
                      <td className="px-6 py-4 font-heading font-bold text-brand-primary sm:px-8">
                        {row.price}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Store Locations */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1290px] px-4 sm:px-6 lg:px-10">
          <div className="text-center">
            <h2 className="font-heading text-3xl font-bold text-black sm:text-4xl">
              Find Our Pawparazzi Pet Store and Spa Near You
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {LOCATIONS.slice(0, 2).map((loc) => (
              <div
                key={loc.slug}
                className="flex flex-col justify-between rounded-3xl border border-brand-border bg-brand-cream-soft p-8"
              >
                <div>
                  <h3 className="font-heading text-2xl font-bold text-black">
                    {loc.name}
                  </h3>
                  <p className="mt-4 flex items-start gap-2.5 text-sm leading-relaxed text-brand-slate">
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
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href={loc.href}
                    className="rounded-full bg-brand-primary px-6 py-2.5 font-heading text-sm font-semibold text-white hover:bg-brand-hover"
                  >
                    Visit
                  </Link>
                  <a
                    href={loc.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-brand-border bg-white px-6 py-2.5 font-heading text-sm font-semibold text-black hover:border-brand-primary hover:text-brand-primary"
                  >
                    Get Directions
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Instagram Strip */}
          <div className="mt-14 rounded-3xl bg-brand-cream p-8 text-center sm:p-12">
            <p className="text-sm font-medium text-brand-slate">
              Real pets. Real transformations. Real smiles.
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold text-black sm:text-3xl">
              Our Little Moments at Pawparazzi
            </h2>
            <p className="mt-2 font-heading text-base font-medium text-brand-primary">
              Want your pet featured here?{" "}
              <a
                href={SITE_INFO.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4"
              >
                Tag us {SITE_INFO.instagramHandle}
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* Google Reviews */}
      <ReviewsSection />

      {/* FAQs */}
      <section className="bg-brand-cream-soft py-16 sm:py-20">
        <div className="mx-auto max-w-[960px] px-4 sm:px-6 lg:px-10">
          <div className="text-center">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">
              Common Questions
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-black sm:text-4xl">
              Frequently asked questions
            </h2>
          </div>
          <div className="mt-10">
            <FaqAccordion />
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <BookingCtaBanner />
    </div>
  );
}
