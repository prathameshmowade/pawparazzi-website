import Link from "next/link";
import {
  Calendar,
  Check,
  Cloud,
  Heart,
  Home,
  Instagram,
  Leaf,
  MapPin,
  PawPrint,
  Phone,
  ShieldCheck,
  Star,
  Umbrella,
} from "lucide-react";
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
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { TeamSection } from "@/components/TeamSection";
import { TransformationsGallery } from "@/components/TransformationsGallery";
import { ReviewsSection } from "@/components/ReviewsSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { BookingCtaBanner } from "@/components/BookingCtaBanner";

const STEP_ICONS = [Calendar, Umbrella, Home];

function WhyCardIcon({ index }: { index: number }) {
  const cls = "h-[28px] w-[28px] text-[#FBCBA4]";
  switch (index) {
    case 0:
      return <Heart className={cls} />;
    case 1:
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 576 512"
          width="28"
          height="28"
          fill="#FBCBA4"
          aria-hidden="true"
        >
          <path d="M298.06 224 448 277.55V496a16 16 0 0 1-16 16h-64a16 16 0 0 1-16-16V384H192v112a16 16 0 0 1-16 16h-64a16 16 0 0 1-16-16V282.09C58.84 268.84 32 233.66 32 192a32 32 0 0 1 64 0 32.06 32.06 0 0 0 32 32h170.06zM544 112v32a64 64 0 0 1-64 64h-32v35.58L320 197.87V48c0-14.25 17.22-21.39 27.31-11.31L374.59 64h53.63c10.91 0 23.75 7.92 28.62 17.69L464 96h64a16 16 0 0 1 16 16zm-112 0a16 16 0 1 0-16 16 16 16 0 0 0 16-16z" />
        </svg>
      );
    case 2:
      return <Star className={cls} />;
    case 3:
      return <ShieldCheck className={cls} />;
    case 4:
      return <Leaf className={cls} />;
    default:
      return <Cloud className={cls} />;
  }
}

export default function HomePage() {
  return (
    <div>
      {/* 1. Hero Section */}
      <section className="overflow-hidden bg-[#F1E8DB] px-[30px] pb-[50px] pt-[95px] md:pb-0 xl:px-[12vw] xl:pb-[3vw] xl:pt-[9vw]">
        <div className="grid grid-cols-1 items-center gap-5 md:gap-0 xl:grid-cols-12">
          <div className="xl:col-span-7">
            <h1 className="font-heading text-[37px] font-semibold leading-[1em] tracking-[-0.02em] text-[#A3342D] md:text-[4.4vw] xl:text-[4.6vw]">
              Hyderabad’s Most Loved Pet Supplies Store &amp; Grooming Spa
            </h1>
            <p className="mt-5 max-w-[612px] font-sans text-[16px] font-normal leading-[26px] text-black">
              Pawparazzi is a pet supplies and grooming spa in Hyderabad where
              pet owners (pet parents) can find quality pet products and gentle
              grooming in one place. We treat your fur-baby just as we treat our
              own, with no rushed grooming and simple, thoughtful care.
            </p>

            {/* Inline Checklist with 12px #A3342D Paw Icons */}
            <ul className="mt-5 mb-[20px] flex flex-wrap items-center gap-x-[15px] gap-y-2">
              {[
                "10,000+ Happy Pets Served",
                "Certified Pet Care Professionals",
                "100% Pet-Safe Products",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-[8px] font-sans text-[15px] font-normal text-black"
                >
                  <PawPrint className="h-[12px] w-[12px] shrink-0 fill-[#A3342D] text-[#A3342D]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5">
              <a
                href={SITE_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-[6px] rounded-[6px] bg-[#A3342D] px-[25px] py-[10px] font-heading text-[16px] font-medium leading-[19px] text-white transition-colors hover:bg-[#911B13] xl:w-1/2"
              >
                <Calendar className="h-[16px] w-[16px]" />
                <span>Book Your Pet&apos;s Session</span>
              </a>
            </div>
          </div>

          {/* Dog Cutout + Circular "Know More" Badge */}
          <div className="relative flex justify-center pt-[60px] xl:col-span-5 xl:justify-end xl:pt-0">
            <img
              src="/wp-content/uploads/2026/03/5-Spa-Day-Goldie-2-768x960.png"
              alt="Happy Golden Retriever at Pawparazzi Grooming Spa"
              className="w-full max-w-[501px] object-contain"
            />

            <div className="absolute right-[14px] top-0 z-10 flex h-[100px] w-[100px] items-center justify-center md:bottom-0 md:right-0 md:top-auto md:mb-[-4vw] md:h-[16vw] md:w-[16vw] xl:bottom-auto xl:right-[-80px] xl:top-[30px] xl:mb-0 xl:mr-[4.5vw] xl:mt-[-3vw] xl:h-[12vw] xl:w-[12vw]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 250.5 250.5"
                className="h-full w-full overflow-visible fill-black font-sans text-[22px] uppercase tracking-[2px] xl:text-[18px] xl:tracking-[3.2px]"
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
                className="absolute flex h-[60px] w-[60px] items-center justify-center rounded-full bg-[#A3342D] text-[#FBCBA4] transition-transform duration-300 hover:scale-110 md:h-[9vw] md:w-[9vw] xl:h-[7.2vw] xl:w-[7.2vw]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 35 35"
                  className="h-[20px] w-[20px] fill-current md:h-[2.8vw] md:w-[2.8vw] xl:h-[2.1vw] xl:w-[2.1vw]"
                >
                  <path d="M16.092 0.905559C16.092 0.40565 16.4988 1.21918e-09 17 1.27233e-09C17.5012 1.32547e-09 17.908 0.40565 17.908 0.905559L17.908 31.9244L27.4545 22.4966C27.8107 22.1448 28.385 22.1472 28.7377 22.5025C29.0902 22.8577 29.0869 23.4305 28.7308 23.7822L17.6381 34.7383C17.2845 35.0872 16.7155 35.0872 16.3619 34.7383L5.26921 23.7822C4.9131 23.4305 4.90976 22.8577 5.26232 22.5025C5.61502 22.1472 6.18934 22.1448 6.5455 22.4966L16.092 31.9244L16.092 0.905559Z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Press Logo Strip */}
      <section className="overflow-hidden bg-white py-[30px]">
        <div className="animate-marquee items-center gap-[60px] px-8 md:gap-[90px]">
          {[...PRESS_LOGOS, ...PRESS_LOGOS, ...PRESS_LOGOS, ...PRESS_LOGOS].map(
            (logo, idx) => (
              <img
                key={`${logo.alt}-${idx}`}
                src={logo.src}
                alt={logo.alt}
                className="h-[45px] w-auto object-contain md:h-[55px]"
              />
            )
          )}
        </div>
      </section>

      {/* 3. Services Offered (with Sticky Card Stacking on Desktop) */}
      <section id="services" className="bg-white pb-[65px] pt-[30px] md:pb-[95px] xl:py-[5vw]">
        <div className="p6-section-px">
          <div className="text-left">
            <h2 className="mb-[15px] font-heading text-[22.23px] font-medium leading-[1.13] text-[#A3342D] md:mb-[22px] md:text-[47px] xl:mb-[28px] xl:text-[5.7vw]">
              Pet Services in Hyderabad Offered at Pawparazzi
            </h2>
            <p className="font-sans text-[16px] font-normal leading-[26px] text-[#86898C]">
              You don’t have to visit multiple places for quality pet care. At
              Pawparazzi, you can find essential pet products and gentle
              grooming services together on a single floor, making it simple and
              convenient for pet parents.
            </p>
          </div>

          <div className="mt-[30px] md:mt-[50px]">
            {HOME_SERVICES.map((svc, idx) => (
              <div
                key={svc.number}
                className="flex flex-col gap-[15px] border-t border-[#86898C] bg-white pb-[40px] pt-[20px] md:pt-[30px] xl:sticky xl:top-[82px] xl:flex-row xl:items-stretch xl:gap-0 xl:pb-[50px] xl:pt-[50px]"
                style={{ zIndex: idx + 1 }}
              >
                <div className="xl:w-[19%]">
                  <h5 className="text-center font-heading text-[23px] font-medium leading-[27.945px] text-[#A3342D]">
                    {svc.number}
                  </h5>
                </div>

                <div className="flex flex-col justify-between xl:min-h-[161px] xl:w-[61%] xl:border-l xl:border-[#86898C] xl:px-[60px] md:px-[30px]">
                  <div>
                    <h2 className="text-center font-heading text-[31px] font-medium leading-[1.13] text-[#A3342D] md:text-left md:text-[40px] xl:-mt-[0.6em] xl:text-[47px] xl:leading-[53.11px]">
                      {svc.title}
                    </h2>

                    <div className="mt-4 space-y-4 font-sans text-[16px] font-normal leading-[26px] text-[#86898C]">
                      {svc.paragraphs.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </div>

                    <p className="mt-5 font-heading text-[16px] font-medium text-black">
                      {svc.listTitle}
                    </p>
                    <ul className="mt-2 space-y-[10px]">
                      {svc.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-[8px] font-sans text-[16px] font-normal leading-[26px] text-[#86898C]"
                        >
                          <Check className="h-[14px] w-[14px] shrink-0 text-[#A3342D]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="mt-5 font-sans text-[16px] font-normal leading-[26px] text-[#86898C]">
                      <strong className="font-semibold text-black">Best For:</strong>{" "}
                      {svc.bestFor}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-center xl:min-h-[161px] xl:w-[20%] xl:border-l xl:border-[#86898C] xl:px-[60px]">
                  <Link
                    href={svc.href}
                    aria-label={`Explore ${svc.title}`}
                    className="flex h-[52.66px] w-[51px] items-center justify-center rounded-[100px] border border-[#A3342D] bg-[#A3342D] text-white transition-transform duration-200 hover:-rotate-[35deg] hover:bg-[#911B13]"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 18 12"
                      width="16"
                      height="11"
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
      <div className="overflow-hidden bg-white py-[30px] md:py-[50px] xl:py-[3vw]">
        <div className="flex min-h-[65px] items-center md:min-h-[105px] xl:min-h-[165px]">
          <div className="animate-marquee-slow items-center">
            {[0, 1, 2, 3].map((idx) => (
              <span key={idx} className="p6-marquee-text">
                Where Every Pet Is Welcomed With Gentle Hands And Genuine Care.
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 5. Results & Moments Carousel */}
      <TransformationsGallery />

      {/* 6. 3 Simple Steps Timeline (.p6-steps-list) */}
      <section className="bg-white py-[50px] xl:py-[5vw]">
        <div className="p6-section-px">
          <div className="text-center">
            <h2 className="mb-[10px] font-heading text-[13px] font-medium uppercase leading-[1em] tracking-[1px] text-[#A3342D] md:mb-[15px] md:text-[14px]">
              3 SIMPLE STEPS TO A HAPPIER PET
            </h2>
            <h2 className="font-heading text-[31px] font-medium leading-[1.13] text-[#A3342D] sm:text-[47px] sm:leading-[53.11px]">
              3 Simple Steps to a Happier Pet
            </h2>
          </div>

          {/* Connected Timeline */}
          <div className="relative mt-[36px] xl:mt-[50px]">
            {/* Horizontal connecting line on Desktop (>=1280px) */}
            <div
              className="pointer-events-none absolute left-[30px] right-0 top-[29.5px] hidden h-[1px] bg-[#A3342D] xl:block"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 gap-[30px] xl:grid-cols-3">
              {STEPS_3.map((item, idx) => {
                const Icon = STEP_ICONS[idx] || Calendar;
                const isLast = idx === STEPS_3.length - 1;
                return (
                  <div
                    key={item.step}
                    className="relative flex flex-row items-start xl:flex-col"
                  >
                    {/* Vertical connecting line between steps on Mobile/Tablet (<1280px) */}
                    {!isLast && (
                      <div
                        className="pointer-events-none absolute bottom-[-30px] left-[29.5px] top-[60px] w-[1px] bg-[#A3342D] xl:hidden"
                        aria-hidden="true"
                      />
                    )}
                    <div className="relative z-10 mr-[15px] flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-full bg-[#A3342D] text-[#FBCBA4] xl:mb-[22px] xl:mr-0">
                      <Icon className="h-[24px] w-[24px]" />
                    </div>
                    <div>
                      <h5 className="font-heading text-[23px] font-medium leading-[27.945px] text-black">
                        {item.step}
                      </h5>
                      <p className="mt-2 font-sans text-[16px] font-normal leading-[26px] text-[#86898C]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Animated Stats Counters */}
      <section className="bg-white pb-[65px] pt-[20px] md:pb-[95px] xl:py-[2vw]">
        <div className="p6-section-px grid grid-cols-1 gap-[50px] md:grid-cols-3 md:gap-8">
          <AnimatedCounter target={8} suffix="+" label="Years" />
          <AnimatedCounter target={10000} suffix="+" label="Pets Served" />
          <AnimatedCounter target={100} suffix="%" label="Pet Safe Products" />
        </div>
      </section>

      {/* 8. Who Are We / Team */}
      <TeamSection />

      {/* 9. Why Pawparazzi (Dark Photo Overlay + 6 Icon Cards) */}
      <section
        className="relative bg-cover bg-center py-[50px] xl:py-[5vw]"
        style={{
          backgroundImage:
            "url('/wp-content/uploads/2026/02/DSC08575-copy-scaled.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/50" />
        <div className="p6-section-px relative z-10">
          <div className="text-center xl:max-w-[70%] xl:text-left">
            <h2 className="font-heading text-[13px] font-medium uppercase leading-[1em] tracking-[1px] text-white md:text-[14px]">
              WHY PAWPARAZZI
            </h2>
            <h2 className="mt-3 font-heading text-[31px] font-medium leading-[1.3em] text-white sm:text-[47px]">
              Why pet parents in Madhapur choose professional care
            </h2>
            <p className="mt-4 font-sans text-[16px] font-normal leading-[26px] text-white xl:mb-[4.2vw]">
              Because your pet deserves a spa treatment like no other / spa day
              just like you!
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-[30px] md:grid-cols-2 xl:grid-cols-3">
            {WHY_PAWPARAZZI.map((feat, idx) => (
              <div
                key={feat.title}
                className="flex flex-col gap-[10px] rounded-[16px] border border-[#FBCBA4] bg-black/15 p-[15px] md:gap-[13px] xl:gap-[17px]"
              >
                <WhyCardIcon index={idx} />
                <div>
                  <h5 className="mb-[10px] font-heading text-[17px] font-medium leading-[1.265em] text-white md:mb-[13px] md:text-[18px] xl:mb-[15px] xl:text-[19px]">
                    {feat.title}
                  </h5>
                  <p className="font-sans text-[16px] font-normal leading-[26px] text-white">
                    {feat.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Full Grooming & Add Ons Card (1290px max width) */}
      <section className="bg-white py-[65px] md:py-[95px] xl:py-[150px]">
        <div className="mx-auto max-w-[1290px] px-[30px] md:px-[70px] xl:px-0">
          <div className="min-h-[420px] overflow-hidden rounded-[16px] border-[0.5px] border-[#86898C] bg-white xl:min-h-[496px]">
            {/* Red Card Header */}
            <div className="rounded-t-[16px] bg-[#A3342D] px-[25px] py-[40px]">
              <h4 className="mb-[15px] font-heading text-[28px] font-medium leading-[34.02px] text-white md:mb-[20px]">
                Full Grooming
              </h4>
              <ul className="flex flex-wrap gap-x-[16px] gap-y-[10px] text-white">
                {FULL_GROOMING_CARD_HEADER_ITEMS.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 font-sans text-[15px] leading-[22px]"
                  >
                    <Check className="h-[11px] w-[11px] shrink-0 text-white" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Card Body */}
            <div className="px-[25px] py-[40px]">
              <div className="space-y-[20px]">
                {FULL_GROOMING_CARD_PRICES.map((item) => (
                  <div key={item.size}>
                    <div className="flex items-baseline font-heading text-[19px] font-semibold text-[#0D0D0D]">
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

              <div className="space-y-[20px]">
                {ADD_ONS.map((addon) => (
                  <div
                    key={addon.name}
                    className="flex items-baseline font-heading text-[19px] font-semibold text-black"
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

      {/* 11. Store Locations (Visit as Plain Text Link with Thin Arrow) */}
      <section className="bg-white py-[50px] md:py-[95px] xl:py-[5vw]">
        <div className="p6-section-px">
          <h2 className="mb-[30px] text-center font-heading text-[31px] font-medium leading-[1.13] text-[#A3342D] sm:mb-[40px] sm:text-[47px] sm:leading-[53.11px] xl:mb-[55px] xl:text-left">
            Find Our Pawparazzi Pet Store and Spa Near You
          </h2>

          <div>
            {LOCATIONS.slice(0, 2).map((loc) => (
              <div
                key={loc.slug}
                className="flex flex-col justify-between gap-[15px] border-t border-[#86898C] py-[20px] md:py-[30px] xl:flex-row xl:items-center xl:py-[45px]"
              >
                <h3 className="font-heading text-[28px] font-medium leading-[39.025px] text-black xl:w-[270px] xl:text-[35px]">
                  {loc.name}
                </h3>
                <p className="flex items-start gap-2 font-sans text-[16px] font-normal leading-[26px] text-black xl:w-[220px]">
                  <MapPin className="mt-1 h-[14px] w-[14px] shrink-0 text-black" />
                  <span>{loc.shortAddress}</span>
                </p>
                <a
                  href={SITE_INFO.phoneHref}
                  className="flex items-center gap-2 font-heading text-[16px] font-medium leading-[24px] text-black transition-colors duration-300 hover:text-[#A3342D] xl:w-[210px]"
                >
                  <Phone className="h-[14px] w-[14px] shrink-0" />
                  <span>{loc.phone}</span>
                </a>
                <div className="xl:flex xl:justify-end">
                  <Link
                    href={loc.href}
                    className="inline-flex flex-row-reverse items-center gap-[10px] font-heading text-[16px] font-medium text-black transition-colors duration-300 hover:text-[#A3342D]"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 22 9"
                      width="22"
                      height="9"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M17.5 0.5L21.5 4.5L17.5 8.5L16.7 7.7L19.3 5.1H0.5V3.9H19.3L16.7 1.3L17.5 0.5Z" />
                    </svg>
                    <span>Visit</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Instagram Moments */}
      <section className="bg-white py-[50px] xl:py-[5vw]">
        <div className="p6-section-px">
          <div className="text-center">
            <p className="font-sans text-[16px] font-normal leading-[26px] text-[#A3342D]">
              Real pets. Real transformations. Real smiles.
            </p>
            <h2 className="mb-[30px] mt-2 font-heading text-[31px] font-medium leading-[1.13] text-[#A3342D] sm:mb-[40px] sm:text-[47px] sm:leading-[53.11px] xl:mb-[55px]">
              Our Little Moments at Pawparazzi
            </h2>
          </div>

          {/* Trustindex Instagram Profile Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 border border-[#E5E5DC] bg-white p-4">
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#A3342D] text-white">
                <Instagram className="h-5 w-5" />
              </div>
              <div>
                <p className="font-sans text-[15px] font-semibold text-black">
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
              className="rounded-[4px] bg-[#0095F6] px-4 py-1.5 font-sans text-[14px] font-semibold text-white transition-opacity hover:opacity-90"
            >
              Follow
            </a>
          </div>

          {/* Sharp-Corner Photo Grid matching Trustindex Feed */}
          <div className="mt-4 grid grid-cols-2 gap-3 xl:grid-cols-4">
            {PHOTOGRAPHY_GALLERY.slice(0, 8).map((photo) => (
              <a
                key={photo.src}
                href={SITE_INFO.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-square overflow-hidden bg-[#F1E8DB]"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </a>
            ))}
          </div>

          <h6 className="mt-6 text-center font-heading text-[19px] font-medium leading-[24px] text-black">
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
      <div className="overflow-hidden bg-white py-[50px] xl:py-[3vw]">
        <div className="flex min-h-[65px] items-center md:min-h-[105px] xl:min-h-[165px]">
          <div className="animate-marquee-slow items-center">
            {[0, 1, 2, 3].map((idx) => (
              <span key={idx} className="p6-marquee-text">
                Serving Happy Pets &amp; Loving Owners With Passion, Care &amp; Quality Goods.
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 14. Google Reviews */}
      <ReviewsSection />

      {/* 15. Grooming Packages Comparison + Other Services */}
      <section className="bg-white py-[50px] xl:py-[5vw]">
        <div className="p6-section-px">
          <div className="text-center">
            <h6 className="mb-[10px] font-heading text-[13px] font-medium uppercase leading-[1em] tracking-[1px] text-[#A3342D] md:mb-[15px] md:text-[14px]">
              SERVICES &amp; PRICING
            </h6>
            <h2 className="mx-auto max-w-[920px] font-heading text-[31px] font-medium leading-[1.13] text-[#A3342D] sm:text-[47px] sm:leading-[53.11px]">
              Check Our Full Pet Grooming Packages
            </h2>
          </div>

          {/* Desktop 5-Column Comparison Table (No horizontal borders/grid lines) */}
          <div className="mt-[38px] hidden md:block xl:mt-[50px]">
            <div className="grid grid-cols-5 items-end gap-[30px] pb-[35px]">
              <div />
              {SINGLE_SESSION_PACKAGES.map((pkg) => (
                <div key={pkg.size} className="px-[1vw] text-center">
                  <h4 className="mb-[17px] font-heading text-[24px] font-medium leading-[34.02px] text-[#A3342D] xl:text-[28px]">
                    {pkg.size}
                  </h4>
                  <p className="mb-[7px] font-sans text-[14px] font-medium uppercase tracking-wider text-[#86898C]">
                    {pkg.weight}
                  </p>
                  <p className="mb-[10px] font-heading text-[28px] font-medium leading-none text-[#A3342D] xl:text-[35px]">
                    {pkg.price}
                  </p>
                </div>
              ))}
            </div>

            <div className="space-y-[30px] xl:space-y-[35px]">
              {FULL_GROOMING_INCLUDES.map((feature) => (
                <div
                  key={feature}
                  className="grid grid-cols-5 items-center gap-[30px]"
                >
                  <div className="flex items-center gap-[15px] font-sans text-[15px] leading-[22px] text-[#911B13]">
                    <PawPrint className="h-[22px] w-[22px] shrink-0 fill-[#A3342D] text-[#A3342D]" />
                    <span>{feature}</span>
                  </div>
                  {SINGLE_SESSION_PACKAGES.map((pkg) => (
                    <div key={pkg.size} className="flex justify-center">
                      <span className="flex h-[24px] w-[24px] items-center justify-center rounded-full bg-[#A3342D] text-white">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 10 10"
                          width="9"
                          height="9"
                          fill="currentColor"
                        >
                          <path d="M8.78 1.23a.75.75 0 0 1 0 1.06L4.28 6.79a.75.75 0 0 1-1.06 0L1.22 4.79a.75.75 0 1 1 1.06-1.06L3.75 5.2l3.97-3.97a.75.75 0 0 1 1.06 0z" />
                        </svg>
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Mobile 2x2 Pricing Cards + Includes List */}
          <div className="mt-7 md:hidden">
            <div className="grid grid-cols-2 gap-[15px]">
              {SINGLE_SESSION_PACKAGES.map((pkg) => (
                <div
                  key={pkg.size}
                  className="relative overflow-hidden rounded-[8px] border-[0.5px] border-[#86898C] bg-[#A3342D] px-[10px] pb-[10px] pt-[80px] text-left"
                >
                  <span className="p6-corner-ribbon">{pkg.size}</span>
                  <div className="flex items-start font-heading text-white">
                    <span className="mr-1 text-[20px] font-medium leading-[19px]">
                      ₹
                    </span>
                    <span className="text-[32px] font-medium leading-none">
                      {pkg.price.replace("₹ ", "")}
                    </span>
                  </div>
                  <p className="my-[16px] font-sans text-[15px] text-[#FBCBA4]">
                    {pkg.mobileRange}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <h5 className="font-heading text-[20px] font-medium text-[#A3342D]">
                Each Session Includes
              </h5>
              <ul className="mt-3 space-y-2.5">
                {FULL_GROOMING_INCLUDES.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-[15px] font-sans text-[15px] leading-[22px] text-[#911B13]"
                  >
                    <PawPrint className="h-[16px] w-[16px] shrink-0 fill-[#A3342D] text-[#A3342D]" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Other Services Table (All Viewports) */}
          <div className="mt-[30px] xl:mt-[50px]">
            <h5 className="pb-[20px] font-heading text-[23px] font-medium leading-[27.945px] text-[#A3342D]">
              Other Services
            </h5>

            <div>
              {/* Header Row */}
              <div className="flex border-b border-[#86898C]">
                <div className="w-1/4 py-[10px] pr-[10px] xl:w-[25%] xl:py-[20px] xl:pr-[30px]">
                  <h5 className="font-heading text-[14px] font-medium text-[#A3342D] xl:text-[23px] xl:leading-[27.945px]">
                    Service
                  </h5>
                </div>
                <div className="w-1/2 border-l border-[#86898C] p-[10px] xl:w-[50%] xl:px-[30px] xl:py-[20px]">
                  <h5 className="font-heading text-[14px] font-medium text-[#A3342D] xl:text-[23px] xl:leading-[27.945px]">
                    What’s Included
                  </h5>
                </div>
                <div className="w-1/4 border-l border-[#86898C] p-[10px] xl:w-[25%] xl:px-[30px] xl:py-[20px]">
                  <h5 className="font-heading text-[14px] font-medium text-[#A3342D] xl:text-[23px] xl:leading-[27.945px]">
                    Price
                  </h5>
                </div>
              </div>

              {/* Rows */}
              {OTHER_SERVICES.map((row) => (
                <div
                  key={row.service}
                  className="flex items-stretch border-b border-[#86898C]"
                >
                  <div className="flex w-1/4 items-center py-[10px] pr-[10px] xl:w-[25%] xl:py-[25px] xl:pr-[30px]">
                    <h6 className="font-heading text-[14px] font-medium leading-[20.24px] text-[#A3342D] xl:text-[16px]">
                      {row.service}
                    </h6>
                  </div>
                  <div className="flex w-1/2 items-center border-l border-[#86898C] p-[10px] font-sans text-[14px] leading-[22px] text-black xl:w-[50%] xl:px-[30px] xl:py-[25px] xl:text-[16px] xl:leading-[26px]">
                    {row.included}
                  </div>
                  <div className="flex w-1/4 items-center border-l border-[#86898C] p-[10px] xl:w-[25%] xl:px-[30px] xl:py-[25px]">
                    <h6 className="font-heading text-[14px] font-medium leading-[20.24px] text-black xl:text-[16px]">
                      {row.price}
                    </h6>
                  </div>
                </div>
              ))}

              {/* Bottom De-Matting & Enquire Row */}
              <div className="py-[20px] text-center">
                <h6 className="pb-[10px] pt-[4px] font-heading text-[19px] font-medium text-[#A3342D]">
                  De-Matting &amp; De-Shedding services are available
                </h6>
                <a
                  href={SITE_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block pb-[10px] font-heading text-[19px] font-medium text-[#A3342D] underline underline-offset-4 hover:text-[#911B13]"
                >
                  Enquire Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 16. FAQs */}
      <section className="bg-white py-[50px] xl:py-[5vw]">
        <div className="p6-section-px">
          <div className="mb-[20px] text-center md:mb-[30px] xl:mb-[40px]">
            <h6 className="mb-[10px] font-heading text-[13px] font-medium uppercase leading-[1em] tracking-[1px] text-[#A3342D] md:mb-[15px] md:text-[14px] xl:mb-[25px]">
              COMMON QUESTIONS
            </h6>
            <h2 className="mx-auto max-w-[630px] font-heading text-[31px] font-medium leading-[1.13] text-[#A3342D] sm:text-[47px] sm:leading-[53.11px]">
              Frequently asked questions
            </h2>
          </div>
          <FaqAccordion />
        </div>
      </section>

      {/* 17. Final CTA Banner */}
      <BookingCtaBanner />
    </div>
  );
}
