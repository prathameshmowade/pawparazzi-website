import Link from "next/link";
import { Calendar } from "lucide-react";
import {
  ADD_ONS,
  FULL_GROOMING_CARD_HEADER_ITEMS,
  FULL_GROOMING_CARD_PRICES,
  FULL_GROOMING_INCLUDES,
  HOME_SERVICES,
  LOCATIONS,
  OTHER_SERVICES,
  PRESS_LOGOS,
  SINGLE_SESSION_PACKAGES,
  SITE_INFO,
  STEPS_3,
  WHY_PAWPARAZZI,
} from "@/data/site";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { InstagramFeed } from "@/components/InstagramFeed";
import { TeamSection } from "@/components/TeamSection";
import { TransformationsGallery } from "@/components/TransformationsGallery";
import { ReviewsSection } from "@/components/ReviewsSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { BookingCtaBanner } from "@/components/BookingCtaBanner";

function SolidPawIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M226.5 92.9c14.3 42.9-.3 86.2-32.6 96.8s-70.1-15.6-84.4-58.5s.3-86.2 32.6-96.8s70.1 15.6 84.4 58.5zM100.4 198.6c18.9 32.4 14.3 70.1-10.2 84.1s-59.7-.9-78.5-33.3S-2.7 179.3 21.8 165.3s59.7 .9 78.5 33.3zM69.2 401.2C121.6 259.9 214.7 224 256 224s134.4 35.9 186.8 177.2c3.6 9.7 5.2 20.1 5.2 30.5l0 1.6c0 25.8-20.9 46.7-46.7 46.7c-11.5 0-22.9-1.4-34-4.2l-88-22c-15.3-3.8-31.3-3.8-46.6 0l-88 22c-11.1 2.8-22.5 4.2-34 4.2C84.9 480 64 459.1 64 433.3l0-1.6c0-10.4 1.6-20.8 5.2-30.5zM421.8 282.7c-24.5-14-29.1-51.7-10.2-84.1s54-47.3 78.5-33.3s29.1 51.7 10.2 84.1s-54 47.3-78.5 33.3zM310.1 189.7c-32.3-10.6-46.9-53.9-32.6-96.8s52.1-69.1 84.4-58.5s46.9 53.9 32.6 96.8s-52.1 69.1-84.4 58.5z" />
    </svg>
  );
}

function SolidCheckIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 448 512"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M438.6 105.4c12.5 12.5 12.5 32.8 0 45.3l-256 256c-12.5 12.5-32.8 12.5-45.3 0l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L160 338.7 393.4 105.4c12.5-12.5 32.8-12.5 45.3 0z" />
    </svg>
  );
}

function StepIcon({ index }: { index: number }) {
  const cls = "h-[24px] w-[24px] text-[#FBCBA4]";
  if (index === 0) {
    return (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" fill="currentColor" className={cls} aria-hidden="true">
        <path d="M128 0c17.7 0 32 14.3 32 32l0 32 128 0 0-32c0-17.7 14.3-32 32-32s32 14.3 32 32l0 32 48 0c26.5 0 48 21.5 48 48l0 48L0 160l0-48C0 85.5 21.5 64 48 64l48 0 0-32c0-17.7 14.3-32 32-32zM0 192l448 0 0 272c0 26.5-21.5 48-48 48L48 512c-26.5 0-48-21.5-48-48L0 192zm64 80l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm128 0l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm144-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0z" />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor" className={cls} aria-hidden="true">
        <path d="M256 0c17.7 0 32 14.3 32 32l0 16.4c114.6 15.1 204.2 108 219.6 222.6 1.5 11.4-3.7 22.8-13.2 29.1s-21.9 6.6-31.8 .8l-1.3-.7C439.9 287.8 414.2 288 393.1 300l-1.3 .7c-18.9 10.8-42 10.8-60.9 0l-1.3-.7c-21.1-12.1-46.8-12.1-67.9 0l-1.3 .7c-1.5 .9-3.1 1.7-4.7 2.4l0 130.9c0 43-34.9 78-78 78s-78-35-78-78l0-18c0-17.7 14.3-32 32-32s32 14.3 32 32l0 18c0 7.7 6.3 14 14 14s14-6.3 14-14l0-130.9c-1.6-.7-3.2-1.5-4.7-2.4l-1.3-.7c-21.1-12.1-46.8-12.1-67.9 0l-1.3 .7c-18.9 10.8-42 10.8-60.9 0l-1.3-.7C97.8 288 72.1 287.8 50.7 300.2l-1.3 .7c-9.9 5.7-22.3 5.5-31.8-.8S2.9 282.4 4.4 271C19.8 156.4 109.4 63.5 224 48.4L224 32c0-17.7 14.3-32 32-32z" />
      </svg>
    );
  }
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" fill="currentColor" className={cls} aria-hidden="true">
      <path d="M575.8 255.5c0 18-15 32.1-32 32.1l-32 0 .7 160.2c0 2.7-.2 5.4-.5 8.1l0 16.2c0 22.1-17.9 40-40 40l-16 0c-1.1 0-2.2 0-3.3-.1c-1.4 .1-2.8 .1-4.2 .1L416 512l-24 0c-22.1 0-40-17.9-40-40l0-24 0-64c0-17.7-14.3-32-32-32l-64 0c-17.7 0-32 14.3-32 32l0 64 0 24c0 22.1-17.9 40-40 40l-24 0-31.9 0c-1.5 0-3-.1-4.5-.2c-1.2 .1-2.4 .2-3.6 .2l-16 0c-22.1 0-40-17.9-40-40l0-112c0-.9 0-1.9 .1-2.8l0-69.7-32 0c-18 0-32-14-32-32.1c0-9 3-17 10-24L266.4 8c7-7 15-8 22-8s15 2 21 7L564.8 231.5c8 7 12 15 11 24z" />
    </svg>
  );
}

function WhyCardIcon({ index }: { index: number }) {
  const cls = "h-[28px] w-[28px] text-[#FBCBA4]";
  switch (index) {
    case 0:
      return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor" className={cls} aria-hidden="true">
          <path d="M47.6 300.4L228.3 469.1c7.5 7 17.4 10.9 27.7 10.9s20.2-3.9 27.7-10.9L464.4 300.4c30.4-28.3 47.6-68 47.6-109.5v-5.8c0-69.9-50.5-129.5-119.4-141C347 36.5 300.6 51.4 268 84L256 96 244 84c-32.6-32.6-79-47.5-124.6-39.9C50.5 55.6 0 115.2 0 185.1v5.8c0 41.5 17.2 81.2 47.6 109.5z" />
        </svg>
      );
    case 1:
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 576 512"
          fill="currentColor"
          className={cls}
          aria-hidden="true"
        >
          <path d="M298.06 224 448 277.55V496a16 16 0 0 1-16 16h-64a16 16 0 0 1-16-16V384H192v112a16 16 0 0 1-16 16h-64a16 16 0 0 1-16-16V282.09C58.84 268.84 32 233.66 32 192a32 32 0 0 1 64 0 32.06 32.06 0 0 0 32 32h170.06zM544 112v32a64 64 0 0 1-64 64h-32v35.58L320 197.87V48c0-14.25 17.22-21.39 27.31-11.31L374.59 64h53.63c10.91 0 23.75 7.92 28.62 17.69L464 96h64a16 16 0 0 1 16 16zm-112 0a16 16 0 1 0-16 16 16 16 0 0 0 16-16z" />
        </svg>
      );
    case 2:
      return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" fill="currentColor" className={cls} aria-hidden="true">
          <path d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z" />
        </svg>
      );
    case 3:
      return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor" className={cls} aria-hidden="true">
          <path d="M256 0c4.6 0 9.2 1 13.4 2.9L457.7 82.8c22 9.3 38.4 31 38.3 57.2c-.5 99.2-41.3 280.7-213.6 363.2c-16.7 8-36.1 8-52.8 0C57.3 420.7 16.5 239.2 16 140c-.1-26.2 16.3-47.9 38.3-57.2L242.7 2.9C246.8 1 251.4 0 256 0zm0 66.8l0 378.1C394 378 431.1 230.1 432 141.4L256 66.8z" />
        </svg>
      );
    case 4:
      return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor" className={cls} aria-hidden="true">
          <path d="M272 96c-78.6 0-145.1 51.5-167.7 122.5c33.6-17 71.5-26.5 111.7-26.5l88 0c8.8 0 16 7.2 16 16s-7.2 16-16 16l-88 0c-16.6 0-32.7 1.9-48.3 5.4c-25.9 5.9-49.9 16.4-71.4 30.7c0 0 0 0 0 0C38.3 298.8 0 364.9 0 440l0 16c0 13.3 10.7 24 24 24s24-10.7 24-24l0-16c0-48.7 20.7-92.5 53.8-123.2C121.6 392.3 190.3 448 272 448l1 0c132.1-.7 239-130.9 239-291.4c0-42.6-7.5-83.1-21.1-119.6c-2.6-6.9-12.7-6.6-16.2-.1C455.9 72.1 418.7 96 376 96L272 96z" />
        </svg>
      );
    default:
      return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 512" fill="currentColor" className={cls} aria-hidden="true">
          <path d="M0 336c0 79.5 64.5 144 144 144l368 0c70.7 0 128-57.3 128-128c0-61.9-44-113.6-102.4-125.4c4.1-10.7 6.4-22.4 6.4-34.6c0-53-43-96-96-96c-19.7 0-38.1 6-53.3 16.2C367 64.2 315.3 32 256 32C167.6 32 96 103.6 96 192c0 2.7 .1 5.4 .2 8.1C40.2 219.8 0 273.2 0 336z" />
        </svg>
      );
  }
}

export default function HomePage() {
  return (
    <div>
      {/* 1. Hero Section — stays 2-column on tablet (md:768px+) & desktop (xl:1280px+) */}
      <section className="overflow-hidden bg-[#F1E8DB] px-[20px] pb-[50px] pt-[95px] md:px-[30px] md:pb-0 md:pt-[70px] xl:px-[12vw] xl:pb-[3vw] xl:pt-[9vw]">
        <div className="grid grid-cols-1 items-center gap-5 md:grid-cols-12 md:gap-0">
          <div className="md:col-span-7">
            <h1 className="font-heading text-[37px] font-semibold leading-[1em] tracking-[-0.02em] text-[#A3342D] md:text-[4.35vw] xl:text-[65.55px]">
              Hyderabad’s Most Loved Pet Supplies Store &amp; Grooming Spa
            </h1>
            <p className="mt-5 max-w-[612px] font-sans text-[15px] font-normal leading-[24.375px] text-black md:text-[16px] md:leading-[26px]">
              Pawparazzi is a pet supplies and grooming spa in Hyderabad where
              pet owners (pet parents) can find quality pet products and gentle
              grooming in one place. We treat your fur-baby just as we treat our
              own, with no rushed grooming and simple, thoughtful care.
            </p>

            {/* Inline Checklist with solid 12px #A3342D Paw Icons */}
            <ul className="mb-[18px] mt-4 flex flex-wrap items-center gap-x-[15px] gap-y-[2px] md:mb-[20px] md:mt-5 md:gap-y-2">
              {[
                "10,000+ Happy Pets Served",
                "Certified Pet Care Professionals",
                "100% Pet-Safe Products",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-[8px] font-sans text-[15px] font-normal leading-[24px] text-black md:text-[16px]"
                >
                  <SolidPawIcon className="h-[12px] w-[12px] shrink-0 text-[#A3342D]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5">
              <a
                href={SITE_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-[6px] rounded-[6px] bg-[#A3342D] px-[25px] py-[10px] font-heading text-[16px] font-medium leading-[19px] text-white transition-colors hover:bg-[#911B13] md:w-[306px]"
              >
                <Calendar className="h-[16px] w-[16px]" />
                <span>Book Your Pet&apos;s Session</span>
              </a>
            </div>
          </div>

          {/* Dog Cutout + Circular "Know More" Badge */}
          <div className="relative flex justify-center pt-[60px] md:col-span-5 md:justify-end md:pt-0">
            <img
              src="/wp-content/uploads/2026/03/5-Spa-Day-Goldie-2-768x960.png"
              alt="Happy Golden Retriever at Pawparazzi Grooming Spa"
              className="w-full max-w-[501px] object-contain"
            />

            <div className="absolute right-0 top-0 z-10 flex h-[100px] w-[100px] items-center justify-center md:bottom-0 md:right-0 md:top-auto md:mb-[-2vw] md:h-[130px] md:w-[130px] xl:bottom-auto xl:right-[-75px] xl:top-[15px] xl:mb-0 xl:mr-[3.5vw] xl:mt-[-2vw] xl:h-[150px] xl:w-[150px]">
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
                className="absolute flex h-[60px] w-[60px] items-center justify-center rounded-full bg-[#A3342D] text-[#FBCBA4] transition-transform duration-300 hover:scale-110 md:h-[78px] md:w-[78px] xl:h-[90px] xl:w-[90px]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 35 35"
                  className="h-[20px] w-[20px] fill-current md:h-[24px] md:w-[24px] xl:h-[28px] xl:w-[28px]"
                >
                  <path d="M16.092 0.905559C16.092 0.40565 16.4988 1.21918e-09 17 1.27233e-09C17.5012 1.32547e-09 17.908 0.40565 17.908 0.905559L17.908 31.9244L27.4545 22.4966C27.8107 22.1448 28.385 22.1472 28.7377 22.5025C29.0902 22.8577 29.0869 23.4305 28.7308 23.7822L17.6381 34.7383C17.2845 35.0872 16.7155 35.0872 16.3619 34.7383L5.26921 23.7822C4.9131 23.4305 4.90976 22.8577 5.26232 22.5025C5.61502 22.1472 6.18934 22.1448 6.5455 22.4966L16.092 31.9244L16.092 0.905559Z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Press Logo Strip */}
      <section className="my-[30px] h-[45px] overflow-hidden bg-white py-0 md:my-0 md:h-auto md:py-[30px]">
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

      {/* 3. Services Offered */}
      <section id="services" className="bg-white pb-[65px] pt-[30px] md:pb-[95px] xl:py-[5vw]">
        <div className="p6-section-px">
          <div className="text-center xl:text-left">
            <h2 className="mb-[15px] font-heading text-[22.23px] font-medium leading-[1.13] text-[#A3342D] md:mb-[22px] md:text-[47px] xl:mb-[28px] xl:text-[5.7vw]">
              Pet Services in Hyderabad
              <br className="hidden xl:inline" /> Offered at Pawparazzi
            </h2>
            <p className="font-sans text-[15px] font-normal leading-[24.375px] text-[#86898C] md:text-[16px] md:leading-[26px]">
              You don’t have to visit multiple places for quality pet care. At
              Pawparazzi, you can find essential pet products and gentle
              grooming services together on a single floor, making it simple and
              convenient for pet parents.
            </p>
          </div>

          <div className="mt-[25px] flex flex-col md:mt-[50px] xl:gap-[50px]">
            {HOME_SERVICES.map((svc, idx) => (
              <div
                key={svc.number}
                className="relative flex flex-col gap-[15px] border-t border-[#86898C] bg-white pb-0 pt-[20px] md:pb-[40px] md:pt-[30px] xl:sticky xl:top-[82px] xl:flex-row xl:items-stretch xl:gap-0 xl:pb-0 xl:pt-[50px]"
                style={{ zIndex: idx + 1 }}
              >
                <div className="xl:w-[19%]">
                  <h5 className="text-center font-heading text-[23px] font-medium leading-[27.945px] text-[#A3342D]">
                    {svc.number}
                  </h5>
                </div>

                <div className="flex flex-col justify-between md:px-[30px] xl:min-h-[161px] xl:w-[61%] xl:border-l xl:border-[#86898C] xl:px-[60px]">
                  <div>
                    <h2 className="text-center font-heading text-[31px] font-medium leading-[1.13] text-[#A3342D] md:text-left md:text-[40px] xl:-mt-[0.15em] xl:text-[47px] xl:leading-[53.11px]">
                      {svc.number === "02" ? (
                        <>
                          Professional Pet
                          <br className="hidden xl:inline" /> Photography.
                        </>
                      ) : (
                        svc.title
                      )}
                    </h2>

                    <div className="mt-4 space-y-4 font-sans text-[15px] font-normal leading-[24.375px] text-[#86898C] md:text-[16px] md:leading-[26px]">
                      {svc.paragraphs.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </div>

                    <p className="mt-5 font-heading text-[15px] font-medium text-black md:text-[16px]">
                      {svc.listTitle}
                    </p>
                    <ul className="mt-2 space-y-[10px]">
                      {svc.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-[8px] font-sans text-[15px] font-normal leading-[24px] text-[#86898C] md:text-[16px] md:leading-[26px]"
                        >
                          <SolidCheckIcon className="h-[14px] w-[14px] shrink-0 text-[#A3342D]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="mt-5 font-sans text-[15px] font-normal leading-[24.375px] text-[#86898C] md:text-[16px] md:leading-[26px]">
                      <strong className="font-semibold text-black">Best For:</strong>{" "}
                      {svc.bestFor}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-center pb-[25px] md:pb-0 xl:min-h-[161px] xl:w-[20%] xl:border-l xl:border-[#86898C] xl:px-[60px]">
                  <Link
                    href={svc.href}
                    aria-label={`Explore ${svc.title}`}
                    className="flex h-[52px] w-[50px] items-center justify-center rounded-[100px] border border-[#A3342D] bg-[#A3342D] text-white transition-transform duration-200 hover:-rotate-[35deg] hover:bg-[#911B13] xl:h-[52.66px] xl:w-[51px]"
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
      <div className="px-[20px] py-[30px] md:px-0 md:py-[50px] xl:py-[3vw]">
        <div className="flex min-h-[65px] items-center overflow-hidden bg-white md:min-h-[105px] xl:min-h-[165px]">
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
              3 Simple Steps to a
              <br className="hidden xl:inline" /> Happier Pet
            </h2>
          </div>

          {/* Connected Timeline */}
          <div className="relative mt-[36px] xl:mt-[50px]">
            {/* Horizontal connecting line on Desktop (>=1280px) */}
            <div
              className="pointer-events-none absolute left-[30px] right-0 top-[29.5px] hidden h-[1px] bg-[#A3342D] xl:block"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 gap-[22px] md:gap-[30px] xl:grid-cols-3">
              {STEPS_3.map((item, idx) => {
                const isLast = idx === STEPS_3.length - 1;
                return (
                  <div
                    key={item.step}
                    className="relative flex flex-row items-start xl:flex-col"
                  >
                    {/* Vertical connecting line between steps on Mobile/Tablet (<1280px) */}
                    {!isLast && (
                      <div
                        className="pointer-events-none absolute bottom-[-22px] left-[29.5px] top-[60px] w-[1px] bg-[#A3342D] md:bottom-[-30px] xl:hidden"
                        aria-hidden="true"
                      />
                    )}
                    <div className="relative z-10 mr-[15px] flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-full bg-[#A3342D] text-[#FBCBA4] xl:mb-[22px] xl:mr-0">
                      <StepIcon index={idx} />
                    </div>
                    <div>
                      <h5 className="font-heading text-[19px] font-medium leading-[23px] text-black md:text-[23px] md:leading-[27.945px]">
                        {item.step}
                      </h5>
                      <p className="mt-2 font-sans text-[15px] font-normal leading-[24.375px] text-[#86898C] md:text-[16px] md:leading-[26px]">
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

          <div className="mt-10 grid grid-cols-1 gap-[20px] md:grid-cols-3 xl:gap-[30px]">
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
                  <p className="font-sans text-[15px] font-normal leading-[24.375px] text-white md:text-[16px] md:leading-[26px]">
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
        <div className="mx-auto max-w-[1290px] px-[20px] md:px-[70px] xl:px-0">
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
                    <SolidCheckIcon className="h-[10px] w-[10px] shrink-0 text-white" />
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
                <h3 className="font-heading text-[24px] font-medium leading-[29px] text-black md:text-[28px] xl:w-[270px] xl:text-[35px] xl:leading-[39.025px]">
                  {loc.name}
                </h3>
                <p className="font-sans text-[15px] font-normal leading-[24.375px] text-black md:text-[16px] md:leading-[26px] xl:w-[220px]">
                  {loc.shortAddress}
                </p>
                <a
                  href={SITE_INFO.phoneHref}
                  className="inline-flex items-center font-heading text-[15px] font-medium leading-[24px] text-black transition-colors duration-300 hover:text-[#A3342D] md:text-[16px] xl:w-[210px]"
                >
                  {loc.phone}
                </a>
                <div className="self-start xl:flex xl:self-auto xl:justify-end">
                  <Link
                    href={loc.href}
                    className="inline-flex w-auto flex-row-reverse items-center gap-[10px] font-heading text-[15px] font-medium text-black transition-colors duration-300 hover:text-[#A3342D] md:text-[16px]"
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

      {/* 13. Marquee Banner 2 */}
      <div className="px-[20px] py-[50px] md:px-0 xl:py-[3vw]">
        <div className="flex min-h-[65px] items-center overflow-hidden bg-white md:min-h-[105px] xl:min-h-[165px]">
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
                    <SolidPawIcon className="h-[22px] w-[22px] shrink-0 text-[#A3342D]" />
                    <span>{feature}</span>
                  </div>
                  {SINGLE_SESSION_PACKAGES.map((pkg) => (
                    <div key={pkg.size} className="flex justify-center">
                      <span className="flex h-[26px] w-[24px] items-center justify-center rounded-full bg-[#A3342D] text-white">
                        <SolidCheckIcon className="h-[14px] w-[14px] text-white" />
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
              <h5 className="font-heading text-[19px] font-medium text-[#A3342D]">
                Each Session Includes
              </h5>
              <ul className="mt-3 space-y-2.5">
                {FULL_GROOMING_INCLUDES.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-[15px] font-sans text-[15px] leading-[22px] text-[#911B13]"
                  >
                    <SolidPawIcon className="h-[16px] w-[16px] shrink-0 text-[#A3342D]" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Other Services Table (All Viewports) */}
          <div className="mt-[30px] xl:mt-[50px]">
            <h5 className="pb-[20px] font-heading text-[19px] font-medium leading-[24px] text-[#A3342D] md:text-[23px] md:leading-[27.945px]">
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
              <div className="py-[16px] text-left md:py-[20px] md:text-center">
                <h6 className="pb-[6px] pt-[4px] font-heading text-[15px] font-medium text-[#A3342D] md:pb-[10px] md:text-[19px]">
                  De-Matting &amp; De-Shedding services are available
                </h6>
                <a
                  href={SITE_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block font-heading text-[17px] font-medium text-[#A3342D] underline underline-offset-4 hover:text-[#911B13] md:pb-[10px] md:text-[19px]"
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
