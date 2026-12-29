import Link from "next/link";
import { Check, Instagram, PawPrint } from "lucide-react";
import {
  ADD_ONS,
  FULL_GROOMING_CARD_HEADER_ITEMS,
  FULL_GROOMING_CARD_PRICES,
  FULL_GROOMING_INCLUDES,
  HOME_SERVICES,
  LOCATIONS,
  OTHER_SERVICES,
  PHOTOGRAPHY_GALLERY,
  PRESS_LOGOS,
  SINGLE_SESSION_PACKAGES,
  SITE_INFO,
  STEPS_3,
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
      {/* 1. Hero Section */}
      <section className="overflow-hidden bg-[#F1E8DB] px-[30px] pb-[50px] pt-[95px] md:px-[6vw] xl:px-[12vw] xl:pb-[3vw] xl:pt-[9vw]">
        <div className="grid grid-cols-1 items-center gap-8 xl:grid-cols-12">
          <div className="xl:col-span-7">
            <h1 className="font-heading text-[37px] font-semibold leading-[37px] tracking-[-0.02em] text-[#A3342D] xl:text-[65.55px] xl:leading-[65.55px]">
              Hyderabad’s Most Loved Pet Supplies Store &amp; Grooming Spa
            </h1>
            <p className="mt-5 max-w-[612px] font-sans text-[16px] font-normal leading-[26px] text-black">
              Pawparazzi is a pet supplies and grooming spa in Hyderabad where
              pet owners (pet parents) can find quality pet products and gentle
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
                  className="flex items-center gap-2.5 font-heading text-[16px] font-medium text-black"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#A3342D] text-white">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-7">
              <a
                href={SITE_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block w-full rounded-[6px] bg-[#A3342D] px-[25px] py-[10px] text-center font-heading text-[16px] font-medium leading-[19px] text-white transition-colors hover:bg-[#911B13] sm:w-auto"
              >
                Book Your Pet&apos;s Session
              </a>
            </div>
          </div>

          {/* Dog Cutout + Circular "Know More" Badge */}
          <div className="relative flex justify-center xl:col-span-5 xl:justify-end">
            <img
              src="/wp-content/uploads/2026/03/5-Spa-Day-Goldie-2-768x960.png"
              alt="Happy Golden Retriever at Pawparazzi Grooming Spa"
              className="w-full max-w-[460px] object-contain"
            />

            <div className="absolute right-[-10px] top-0 z-10 flex h-[100px] w-[100px] items-center justify-center xl:right-[-55px] xl:top-[30px] xl:h-[168px] xl:w-[168px]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 250.5 250.5"
                className="h-full w-full fill-black font-sans text-[22px] uppercase tracking-[2px] xl:text-[18px] xl:tracking-[3.2px]"
                aria-hidden="true"
              >
                <path
                  d="M.25,125.25a125,125,0,1,1,125,125,125,125,0,0,1-125-125"
                  id="e-path-57bba4c"
                  fill="none"
                />
                <text>
                  <textPath href="#e-path-57bba4c" startOffset="0%">
                    Know More – Know More –Know More – Know More –
                  </textPath>
                </text>
              </svg>
              <a
                href="#services"
                aria-label="Know More"
                className="absolute flex h-[56px] w-[56px] items-center justify-center rounded-full bg-[#A3342D] text-[#FBCBA4] transition-transform duration-300 hover:scale-110 xl:h-[88px] xl:w-[88px]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 35 35"
                  className="h-[20px] w-[20px] fill-current xl:h-[30px] xl:w-[30px]"
                >
                  <path d="M16.092 0.905559C16.092 0.40565 16.4988 1.21918e-09 17 1.27233e-09C17.5012 1.32547e-09 17.908 0.40565 17.908 0.905559L17.908 31.9244L27.4545 22.4966C27.8107 22.1448 28.385 22.1472 28.7377 22.5025C29.0902 22.8577 29.0869 23.4305 28.7308 23.7822L17.6381 34.7383C17.2845 35.0872 16.7155 35.0872 16.3619 34.7383L5.26921 23.7822C4.9131 23.4305 4.90976 22.8577 5.26232 22.5025C5.61502 22.1472 6.18934 22.1448 6.5455 22.4966L16.092 31.9244L16.092 0.905559Z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Press Logo Strip */}
      <section className="overflow-hidden bg-white py-6">
        <div className="animate-marquee items-center gap-16 px-8">
          {[...PRESS_LOGOS, ...PRESS_LOGOS, ...PRESS_LOGOS, ...PRESS_LOGOS].map(
            (logo, idx) => (
              <img
                key={`${logo.alt}-${idx}`}
                src={logo.src}
                alt={logo.alt}
                className="h-[36px] w-auto object-contain opacity-85 transition hover:opacity-100 sm:h-[44px]"
              />
            )
          )}
        </div>
      </section>

      {/* 3. Services Offered */}
      <section id="services" className="bg-white py-[60px] lg:py-[100px]">
        <div className="p6-section-px">
          <h2 className="font-heading text-[22.23px] font-medium leading-[25.12px] text-[#A3342D] md:text-[48px] md:leading-[54px] xl:text-[81.225px] xl:leading-[91.7842px]">
            Pet Services in Hyderabad Offered at Pawparazzi
          </h2>
          <p className="mt-5 max-w-[780px] font-sans text-[16px] font-normal leading-[26px] text-[#86898C]">
            You don’t have to visit multiple places for quality pet care. At
            Pawparazzi, you can find essential pet products and gentle grooming
            services together on a single floor, making it simple and convenient
            for pet parents.
          </p>

          <div className="mt-12">
            {HOME_SERVICES.map((svc) => (
              <div
                key={svc.number}
                className="flex flex-col gap-5 border-t border-[#86898C] py-[50px] xl:flex-row xl:items-stretch xl:gap-0"
              >
                <div className="xl:w-[18%]">
                  <h5 className="text-center font-heading text-[23px] font-medium leading-[27.945px] text-[#A3342D] xl:text-left">
                    {svc.number}
                  </h5>
                </div>

                <div className="xl:w-[62%] xl:pr-10">
                  <h2 className="font-heading text-[31px] font-medium leading-[1.13] text-[#A3342D] xl:text-[47px] xl:leading-[53.11px]">
                    {svc.title}
                  </h2>

                  <div className="mt-4 space-y-4 font-sans text-[16px] font-normal leading-[26px] text-[#86898C]">
                    {svc.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>

                  <p className="mt-6 font-heading text-[16px] font-medium text-black">
                    {svc.listTitle}
                  </p>
                  <ul className="mt-2 list-disc space-y-1.5 pl-5 font-sans text-[16px] font-normal leading-[26px] text-[#86898C]">
                    {svc.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <p className="mt-5 font-sans text-[16px] font-normal leading-[26px] text-[#86898C]">
                    <strong className="font-semibold text-black">Best For:</strong>{" "}
                    {svc.bestFor}
                  </p>
                </div>

                <div className="flex items-center justify-center xl:min-h-[161px] xl:w-[20%] xl:border-l xl:border-[#86898C] xl:px-[60px]">
                  <Link
                    href={svc.href}
                    aria-label={`Explore ${svc.title}`}
                    className="flex h-[52.66px] w-[51px] items-center justify-center rounded-[100px] border border-[#A3342D] bg-[#A3342D] text-white transition-all duration-300 hover:-rotate-[35deg] hover:bg-[#911B13]"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 18 12"
                      width="18"
                      height="12"
                      fill="currentColor"
                    >
                      <path d="M17.0988 5.45522L12.1438 0.500221C11.9986 0.355015 11.8016 0.273437 11.5963 0.273438C11.3909 0.273438 11.194 0.355015 11.0488 0.500221C10.9036 0.645427 10.822 0.84237 10.822 1.04772C10.822 1.25307 10.9036 1.45002 11.0488 1.59522L14.6818 5.22822H1.44978C1.2445 5.22822 1.04763 5.30977 0.902481 5.45492C0.757327 5.60007 0.675781 5.79694 0.675781 6.00222C0.675781 6.2075 0.757327 6.40437 0.902481 6.54952C1.04763 6.69468 1.2445 6.77622 1.44978 6.77622H14.6818L11.0488 10.4092C10.9036 10.5544 10.822 10.7514 10.822 10.9567C10.822 11.1621 10.9036 11.359 11.0488 11.5042C11.194 11.6494 11.3909 11.731 11.5963 11.731C11.8016 11.731 11.9986 11.6494 12.1438 11.5042L17.0978 6.54922C17.2429 6.40422 17.3245 6.20756 17.3247 6.00243C17.3249 5.7973 17.2436 5.60048 17.0988 5.45522Z" />
                    </svg>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Marquee Banner 1 */}
      <div className="overflow-hidden bg-white py-6">
        <div className="animate-marquee-slow items-center gap-12">
          {[0, 1, 2, 3].map((idx) => (
            <span key={idx} className="p6-marquee-text">
              Where Every Pet Is Welcomed With Gentle Hands And Genuine Care.
            </span>
          ))}
        </div>
      </div>

      {/* 5. Results & Moments Carousel */}
      <TransformationsGallery />

      {/* 6. 3 Simple Steps */}
      <section className="bg-white py-[60px] lg:py-[100px]">
        <div className="p6-section-px">
          <h2 className="font-heading text-[14px] font-medium uppercase leading-[14px] tracking-[1px] text-[#A3342D]">
            3 SIMPLE STEPS TO A HAPPIER PET
          </h2>
          <h2 className="mt-3 font-heading text-[31px] font-medium leading-[1.13] text-[#A3342D] sm:text-[47px] sm:leading-[53.11px]">
            3 Simple Steps to a Happier Pet
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-[30px] md:grid-cols-3">
            {STEPS_3.map((item) => (
              <div key={item.step}>
                <h5 className="font-heading text-[23px] font-medium leading-[27.945px] text-[#A3342D]">
                  {item.step}
                </h5>
                <p className="mt-3 font-sans text-[16px] font-normal leading-[26px] text-[#86898C]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Stats Counters */}
      <section className="bg-white py-[40px] lg:py-[60px]">
        <div className="p6-section-px grid grid-cols-1 gap-8 md:grid-cols-3">
          {[
            { value: "8+", label: "Years" },
            { value: "10000+", label: "Pets Served" },
            { value: "100%", label: "Pet Safe Products" },
          ].map((stat) => (
            <div key={stat.label} className="text-center md:text-left">
              <p className="font-heading text-[36px] font-medium leading-none text-[rgba(145,27,19,0.65)] xl:text-[85px]">
                {stat.value}
              </p>
              <p className="mt-3 font-heading text-[19px] font-medium leading-[24px] text-black">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 8. Who Are We / Team */}
      <TeamSection />

      {/* 9. Why Pawparazzi (Dark Photo Overlay) */}
      <section
        className="relative bg-cover bg-center py-[65px] lg:py-[110px]"
        style={{
          backgroundImage:
            "url('/wp-content/uploads/2026/02/DSC08575-copy-scaled.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/50" />
        <div className="p6-section-px relative z-10">
          <h2 className="font-heading text-[14px] font-medium uppercase leading-[14px] tracking-[1px] text-white">
            WHY PAWPARAZZI
          </h2>
          <h2 className="mt-3 max-w-[920px] font-heading text-[34px] font-medium leading-[1.15] text-white sm:text-[47px] xl:text-[61.1px] xl:leading-[69px]">
            Why pet parents in Madhapur choose professional care
          </h2>
          <p className="mt-3 font-sans text-[16px] font-normal leading-[26px] text-white">
            Because your pet deserves a spa treatment like no other / spa day
            just like you!
          </p>

          <div className="mt-10 grid grid-cols-1 gap-[30px] md:grid-cols-2 xl:grid-cols-3">
            {WHY_PAWPARAZZI.map((feat) => (
              <div
                key={feat.title}
                className="rounded-[16px] border border-[#FBCBA4] bg-black/15 p-[15px] sm:p-[22px]"
              >
                <h5 className="font-heading text-[19px] font-medium leading-[24.035px] text-white">
                  {feat.title}
                </h5>
                <p className="mt-2 font-sans text-[16px] font-normal leading-[26px] text-white/85">
                  {feat.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Full Grooming & Add Ons Card */}
      <section className="bg-white py-[65px] lg:py-[150px]">
        <div className="p6-section-px">
          <div className="min-h-[420px] overflow-hidden rounded-[16px] border-[0.5px] border-[#86898C] bg-white xl:min-h-[496px]">
            {/* Red Card Header */}
            <div className="rounded-t-[16px] bg-[#A3342D] px-[25px] py-[40px]">
              <h4 className="font-heading text-[28px] font-medium leading-[34.02px] text-white">
                Full Grooming
              </h4>
              <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2.5 text-white">
                {FULL_GROOMING_CARD_HEADER_ITEMS.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 font-sans text-[15px] leading-[22px]"
                  >
                    <Check className="h-4 w-4 shrink-0 text-white" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Card Body */}
            <div className="px-[25px] py-[40px]">
              <div className="space-y-5">
                {FULL_GROOMING_CARD_PRICES.map((item) => (
                  <div key={item.size}>
                    <div className="flex items-baseline font-heading text-[18px] font-medium text-[#0D0D0D]">
                      <span>{item.size}</span>
                      <span className="p6-price-dots" />
                      <span>{item.price}</span>
                    </div>
                    <p className="mt-1 font-sans text-[15px] text-[#86898C]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>

              <h4 className="mb-[12px] mt-[24px] font-heading text-[28px] font-medium leading-[34.02px] text-[#A3342D]">
                Add Ons
              </h4>

              <div className="space-y-4">
                {ADD_ONS.map((addon) => (
                  <div
                    key={addon.name}
                    className="flex items-baseline font-heading text-[18px] font-medium text-black"
                  >
                    <span>{addon.name}</span>
                    <span className="p6-price-dots" />
                    <span>{addon.price}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11. Store Locations */}
      <section className="bg-white py-[50px] lg:py-[80px]">
        <div className="p6-section-px">
          <h2 className="font-heading text-[31px] font-medium leading-[1.13] text-[#A3342D] sm:text-[47px] sm:leading-[53.11px]">
            Find Our Pawparazzi Pet Store and Spa Near You
          </h2>

          <div className="mt-10">
            {LOCATIONS.slice(0, 2).map((loc) => (
              <div
                key={loc.slug}
                className="flex flex-col justify-between gap-4 border-t border-[#86898C] py-[45px] xl:flex-row xl:items-center"
              >
                <h3 className="font-heading text-[28px] font-medium leading-[39.025px] text-black xl:w-[22%] xl:text-[35px]">
                  {loc.name}
                </h3>
                <p className="font-sans text-[16px] font-normal leading-[26px] text-[#86898C] xl:w-[42%]">
                  {loc.shortAddress}
                </p>
                <a
                  href={SITE_INFO.phoneHref}
                  className="font-heading text-[16px] font-medium leading-[24px] text-black hover:text-[#A3342D] xl:w-[20%]"
                >
                  {loc.phone}
                </a>
                <div className="xl:flex xl:w-[16%] xl:justify-end">
                  <Link
                    href={loc.href}
                    className="inline-block rounded-[6px] bg-[#A3342D] px-[28px] py-[12px] font-heading text-[16px] font-medium leading-[19px] text-white transition-colors hover:bg-[#911B13]"
                  >
                    Visit
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Instagram Moments */}
      <section className="bg-white py-[50px] lg:py-[80px]">
        <div className="p6-section-px">
          <p className="font-sans text-[16px] font-normal leading-[26px] text-[#86898C]">
            Real pets. Real transformations. Real smiles.
          </p>
          <h2 className="mt-2 font-heading text-[31px] font-medium leading-[1.13] text-[#A3342D] sm:text-[47px] sm:leading-[53.11px]">
            Our Little Moments at Pawparazzi
          </h2>

          {/* Trustindex-style Instagram Header */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-[12px] border border-[#E5E5DC] bg-[#F9F9F1] p-5">
            <div className="flex items-center gap-3.5">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#A3342D] text-white">
                <Instagram className="h-6 w-6" />
              </div>
              <div>
                <p className="font-heading text-[16px] font-semibold text-black">
                  pawparazzipetstore
                </p>
                <p className="font-sans text-[13px] text-[#86898C]">
                  37 posts &nbsp;·&nbsp; 391 followers
                </p>
              </div>
            </div>
            <a
              href={SITE_INFO.instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-[6px] bg-[#A3342D] px-5 py-2 font-heading text-[14px] font-medium text-white transition-colors hover:bg-[#911B13]"
            >
              Follow
            </a>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {PHOTOGRAPHY_GALLERY.slice(0, 8).map((photo) => (
              <a
                key={photo.src}
                href={SITE_INFO.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group aspect-square overflow-hidden rounded-[10px] bg-[#F1E8DB]"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </a>
            ))}
          </div>

          <h6 className="mt-6 font-heading text-[19px] font-medium leading-[24px] text-black">
            Want your pet featured here?{" "}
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

      {/* 13. Marquee Banner 2 */}
      <div className="overflow-hidden bg-white py-6">
        <div className="animate-marquee-slow items-center gap-12">
          {[0, 1, 2, 3].map((idx) => (
            <span key={idx} className="p6-marquee-text">
              Serving Happy Pets &amp; Loving Owners With Passion, Care &amp; Quality Goods.
            </span>
          ))}
        </div>
      </div>

      {/* 14. Google Reviews */}
      <ReviewsSection />

      {/* 15. Grooming Packages Comparison + Other Services */}
      <section className="bg-white py-[60px] lg:py-[100px]">
        <div className="p6-section-px">
          <h6 className="font-heading text-[14px] font-medium uppercase leading-[14px] tracking-[1px] text-[#A3342D]">
            SERVICES &amp; PRICING
          </h6>
          <h2 className="mt-3 font-heading text-[31px] font-medium leading-[1.13] text-[#A3342D] sm:text-[47px] sm:leading-[53.11px]">
            Check Our Full Pet Grooming Packages
          </h2>

          {/* Desktop 5-Column Comparison Table */}
          <div className="mt-[50px] hidden md:block">
            <div className="grid grid-cols-5 items-end gap-[30px] border-b border-[#E5E5DC] pb-6">
              <div />
              {SINGLE_SESSION_PACKAGES.map((pkg) => (
                <div key={pkg.size} className="px-2 text-center">
                  <h4 className="font-heading text-[24px] font-medium leading-[34.02px] text-[#A3342D] xl:text-[28px]">
                    {pkg.size}
                  </h4>
                  <p className="mt-1 font-sans text-[13px] font-medium uppercase tracking-wider text-[#86898C]">
                    {pkg.weight}
                  </p>
                  <p className="mt-3 font-heading text-[28px] font-medium leading-none text-[#A3342D] xl:text-[35px]">
                    {pkg.price}
                  </p>
                </div>
              ))}
            </div>

            <div className="divide-y divide-[#E5E5DC]">
              {FULL_GROOMING_INCLUDES.map((feature) => (
                <div
                  key={feature}
                  className="grid grid-cols-5 items-center gap-[30px] py-[22px]"
                >
                  <div className="flex items-start gap-2.5 font-sans text-[15px] leading-[22px] text-black">
                    <PawPrint className="mt-0.5 h-4 w-4 shrink-0 text-[#A3342D]" />
                    <span>{feature}</span>
                  </div>
                  {SINGLE_SESSION_PACKAGES.map((pkg) => (
                    <div key={pkg.size} className="flex justify-center">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#A3342D] text-white">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Mobile 2x2 Pricing Cards + Includes List */}
          <div className="mt-8 md:hidden">
            <div className="grid grid-cols-2 gap-[15px]">
              {SINGLE_SESSION_PACKAGES.map((pkg) => (
                <div
                  key={pkg.size}
                  className="relative overflow-hidden rounded-[8px] border-[0.5px] border-[#86898C] bg-[#A3342D] px-[10px] pb-[10px] pt-[80px] text-left"
                >
                  <span className="p6-corner-ribbon">{pkg.size}</span>
                  <div className="flex items-start font-heading text-white">
                    <span className="mr-1 text-[20px] font-medium leading-none">₹</span>
                    <span className="text-[32px] font-medium leading-none">
                      {pkg.price.replace("₹ ", "")}
                    </span>
                  </div>
                  <p className="my-[16px] font-sans text-[14px] text-[#FBCBA4]">
                    {pkg.mobileRange}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <h5 className="font-heading text-[19px] font-medium text-black">
                Each Session Includes
              </h5>
              <ul className="mt-3 space-y-2.5">
                {FULL_GROOMING_INCLUDES.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 font-sans text-[15px] leading-[22px] text-[#86898C]"
                  >
                    <PawPrint className="mt-0.5 h-4 w-4 shrink-0 text-[#A3342D]" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Other Services Table (All Viewports) */}
          <div className="mt-[45px]">
            <h5 className="font-heading text-[23px] font-medium leading-[27.945px] text-[#A3342D]">
              Other Services
            </h5>

            <div className="mt-4">
              {/* Header Row */}
              <div className="flex border-b border-[#86898C]">
                <div className="w-1/4 py-[10px] pr-[10px] xl:w-[28%] xl:py-[25px] xl:pr-[30px]">
                  <h5 className="font-heading text-[15px] font-medium text-[#A3342D] xl:text-[23px] xl:leading-[27.945px]">
                    Service
                  </h5>
                </div>
                <div className="w-1/2 p-[10px] xl:w-[44%] xl:px-[30px] xl:py-[25px]">
                  <h5 className="font-heading text-[15px] font-medium text-[#A3342D] xl:text-[23px] xl:leading-[27.945px]">
                    What’s Included
                  </h5>
                </div>
                <div className="w-1/4 p-[10px] xl:w-[28%] xl:px-[30px] xl:py-[25px]">
                  <h5 className="font-heading text-[15px] font-medium text-[#A3342D] xl:text-[23px] xl:leading-[27.945px]">
                    Price
                  </h5>
                </div>
              </div>

              {/* Rows */}
              {OTHER_SERVICES.map((row) => (
                <div
                  key={row.service}
                  className="flex items-start border-b border-[#86898C]"
                >
                  <div className="w-1/4 py-[10px] pr-[10px] xl:w-[28%] xl:py-[25px] xl:pr-[30px]">
                    <h6 className="font-heading text-[14px] font-medium leading-[20.24px] text-black xl:text-[16px]">
                      {row.service}
                    </h6>
                  </div>
                  <div className="w-1/2 p-[10px] font-sans text-[14px] leading-[22px] text-[#86898C] xl:w-[44%] xl:px-[30px] xl:py-[25px] xl:text-[16px] xl:leading-[26px]">
                    {row.included}
                  </div>
                  <div className="w-1/4 p-[10px] xl:w-[28%] xl:px-[30px] xl:py-[25px]">
                    <h6 className="font-heading text-[14px] font-medium leading-[20.24px] text-black xl:text-[16px]">
                      {row.price}
                    </h6>
                  </div>
                </div>
              ))}

              {/* Bottom De-Matting & Enquire Row */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#86898C] py-[20px]">
                <h6 className="font-heading text-[16px] font-medium text-black">
                  De-Matting &amp; De-Shedding services are available
                </h6>
                <a
                  href={SITE_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-heading text-[16px] font-medium text-[#A3342D] underline underline-offset-4 hover:text-[#911B13]"
                >
                  Enquire Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 16. FAQs */}
      <section className="bg-white py-[60px] lg:py-[100px]">
        <div className="p6-section-px">
          <div className="text-center">
            <h6 className="font-heading text-[14px] font-medium uppercase leading-[14px] tracking-[1px] text-[#A3342D]">
              COMMON QUESTIONS
            </h6>
            <h2 className="mt-3 font-heading text-[31px] font-medium leading-[1.13] text-[#A3342D] sm:text-[47px] sm:leading-[53.11px]">
              Frequently asked questions
            </h2>
          </div>
          <div className="mt-10">
            <FaqAccordion />
          </div>
        </div>
      </section>

      {/* 17. Final CTA Banner */}
      <BookingCtaBanner />
    </div>
  );
}
