import type { Metadata } from "next";
import Link from "next/link";
import { Check, Phone } from "lucide-react";
import {
  GROOMING_FAQS,
  LOCATIONS,
  PHOTOGRAPHY_GALLERY,
  PHOTOGRAPHY_PACKAGES,
  SITE_INFO,
} from "@/data/site";
import { TeamSection } from "@/components/TeamSection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { PhotographyPortfolioSlider } from "@/components/PhotographyPortfolioSlider";

export const metadata: Metadata = {
  title: "Best Pet Photography in Hyderabad for Dogs",
  description:
    "Capture adorable moments with professional pet photography in Hyderabad at Pawparazzi. Preserve special moments with your beloved pets through timeless portraiture.",
};

const WHY_PHOTOGRAPHY = [
  {
    title: "Preserve Precious Memories",
    description:
      "Professional portraits freeze time — beautiful, timeless, and precious beyond compare. These aren’t just photos; they become memories you keep for life.",
  },
  {
    title: "Capture Their True Personality",
    description:
      "That head tilt. Those puppy eyes. The way you play together. We capture those fleeting moments of joy, not forced poses.",
  },
  {
    title: "Real Moments Over Snapshots",
    description:
      "The difference between a quick snapshot lost in a phone gallery and preserved portraits you can re-live whenever you want.",
  },
  {
    title: "Perfect for Special Occasions",
    description:
      "Birthdays, family portraits, farewell memories, or just because you want to celebrate them. These moments deserve to be remembered properly.",
  },
];

const PHASES = [
  {
    phase: "PHASE 1",
    subtitle: "PRE-SHOOT (Before We Begin)",
    steps: [
      {
        title: "Step 1: Questionnaire",
        desc: "A short form to understand your pet, your vision, and expectations.",
      },
      {
        title: "Step 2: Process Meeting",
        desc: "We explain the full process, timelines, and editing workflow, and finalize the contract.",
      },
      {
        title: "Step 3: Ideation",
        desc: "We plan the concept, locations, outfits, props, themes, and moodboard.",
      },
    ],
  },
  {
    phase: "PHASE 2",
    subtitle: "PRODUCTION (Shoot Day)",
    steps: [
      {
        title: "Step 1: Outfit Selection",
        desc: "Outfits are finalized a week before the shoot with our styling support.",
      },
      {
        title: "Step 2: Shoot Day",
        desc: "We follow your pet’s comfort and capture natural moments.",
      },
      {
        title: "Step 3: Payment",
        desc: "50% at booking, 50% after the shoot (cash or online).",
      },
    ],
  },
  {
    phase: "PHASE 3",
    subtitle: "POST-PRODUCTION (After the Shoot)",
    steps: [
      {
        title: "Step 1: Photo Selection",
        desc: "We share a private gallery for you and your family to shortlist your favourite photos.",
      },
      {
        title: "Step 2: Editing Process",
        desc: "We edit your selected photos (leash removal, clean-ups, minor fixes) and deliver final images in 7–10 days.",
      },
      {
        title: "Step 3: Memory Box",
        desc: "Your edited photos are printed, framed, packed with goodies, and shipped in our Memory Box.",
      },
    ],
  },
];

const PROMISES = [
  {
    title: "Clear Communication",
    description:
      "From your first enquiry to the final delivery, we keep you informed every step of the way. No surprises, just transparency.",
  },
  {
    title: "Continuous Guidance",
    description:
      "Outfit selections, location scouting, timing — we personally guide you through every detail to make sure your vision comes to life.",
  },
  {
    title: "Timely Deliverables",
    description:
      "We respect your time. Your edited photographs are delivered within the agreed timeline with no unnecessary delays.",
  },
  {
    title: "Professionally Edited Photos",
    description:
      "Every image is meticulously edited — leash removal, face swaps, background clean-ups — to bring out the beauty in every moment.",
  },
  {
    title: "Safety & Comfort for Your Pet",
    description:
      "Your fur-baby’s well-being comes first. We work at their pace with patience, breaks, and treats. No rushing, no forcing.",
  },
  {
    title: "Guaranteed Satisfaction",
    description:
      "We don’t stop until you’re in love with your photos. Your happiness and satisfaction is our ultimate goal.",
  },
];

const NON_INCLUSIONS = [
  "RAW images",
  "Selection gallery downloads",
  "BTS videos",
  "Substituting prints/frames for extra edited images",
  "Extra props or custom setups",
  "Travel charges",
];

const PORTFOLIO_13 = [
  ...PHOTOGRAPHY_GALLERY,
  {
    src: "/wp-content/uploads/2026/02/DSC03041-copy-scaled.jpg",
    alt: "Pawparazzi Signature Portrait",
  },
];

export default function PetPhotographyPage() {
  return (
    <div>
      {/* Dark Photo Hero (Centered) */}
      <section
        className="relative flex min-h-[280px] items-center justify-center bg-cover bg-center py-16 text-center lg:min-h-[340px]"
        style={{
          backgroundImage:
            "url('/wp-content/uploads/2026/03/DSC08064-copy-scaled.webp')",
        }}
      >
        <div className="absolute inset-0 bg-black/55" />
        <div className="p6-section-px relative z-10 w-full text-center text-white">
          <div className="font-heading text-[14px] font-medium text-[#FBCBA4]">
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <span>/</span>
            <span>Pet Photography</span>
          </div>
          <h2 className="mt-2 font-heading text-[36px] font-medium leading-[1.13] text-white sm:text-[47px] sm:leading-[53.11px]">
            Pet Photography
          </h2>
        </div>
      </section>

      {/* Intro: Left #A3342D Card + Right Heading, Badges & Buttons */}
      <section className="bg-white py-[55px] lg:py-[90px]">
        <div className="p6-section-px grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[16px] bg-[#A3342D] p-8 text-center text-white shadow-sm">
              <a
                href={SITE_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-[6px] bg-white px-6 py-3 font-heading text-[16px] font-medium text-[#A3342D] hover:bg-[#F1E8DB]"
              >
                Book Photoshoot
              </a>
              <p className="mt-6 font-heading text-[14px] uppercase tracking-[1px] text-[#FBCBA4]">
                Packages from
              </p>
              <p className="mt-2 font-heading text-[47px] font-medium leading-none text-white">
                ₹19,500/-
              </p>
              <div className="mt-6 overflow-hidden rounded-[12px]">
                <img
                  src="/wp-content/uploads/2026/03/DSC06620-copy-scaled.jpg"
                  alt="Pawparazzi Pet Photography portrait"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="text-center lg:col-span-7">
            <h3 className="font-heading text-[28px] font-medium leading-[1.2] text-[#A3342D] sm:text-[35px] sm:leading-[40.25px]">
              Professional Pet Photography in Hyderabad
            </h3>
            <p className="mt-4 font-sans text-[16px] leading-[26px] text-[#86898C]">
              When you are always taking your pet’s photos, who is taking your
              photo with them? At Pawparazzi, we capture the relationship you
              share with your fur-baby through timeless portraiture for you to
              relive again &amp; again.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {[
                "4.9 ★ Google Rating",
                "18,000+ Instagram Followers",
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
                href={SITE_INFO.portfolioHref}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-[6px] border border-[#A3342D] px-[22px] py-[12px] font-heading text-[16px] font-medium text-[#A3342D] hover:bg-[#A3342D] hover:text-white"
              >
                View Portfolio
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Sub-Banner: Give Your Pet the Care They Deserve */}
      <section
        className="relative flex min-h-[360px] items-center justify-center bg-cover bg-center py-20 lg:min-h-[480px]"
        style={{
          backgroundImage:
            "url('/wp-content/uploads/2026/02/DSC03041-copy-scaled.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/55" />
        <div className="p6-section-px relative z-10 text-center">
          <h2 className="font-heading text-[31px] font-medium leading-[1.13] text-white sm:text-[47px] sm:leading-[53.11px]">
            Give Your Pet the Care They Deserve
          </h2>
        </div>
      </section>

      {/* Why Pet Photography (4 Columns in 1 Row, 23px H5 #A3342D Titles) */}
      <section className="bg-[#F9F9F1] py-[60px] lg:py-[90px]">
        <div className="p6-section-px">
          <div className="text-center">
            <h2 className="font-heading text-[31px] font-medium leading-[1.13] text-[#A3342D] sm:text-[47px] sm:leading-[53.11px]">
              Because They Grow Up Faster Than We Expect
            </h2>
            <p className="mx-auto mt-3 max-w-[760px] font-sans text-[16px] leading-[26px] text-[#86898C]">
              They won’t be young forever. Puppies grow. Seniors slow down.
              These moments deserve more than blurry phone pictures lost in a
              gallery of millions of photos.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_PHOTOGRAPHY.map((item) => (
              <div
                key={item.title}
                className="rounded-[16px] border border-[#E5E5DC] bg-white p-6"
              >
                <h5 className="font-heading text-[23px] font-medium leading-[28px] text-[#A3342D]">
                  {item.title}
                </h5>
                <p className="mt-3 font-sans text-[15px] leading-[24px] text-[#86898C]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3-Phase Alternating Rows */}
      <section className="bg-white py-[60px] lg:py-[90px]">
        <div className="p6-section-px">
          <div className="text-center">
            <h2 className="font-heading text-[31px] font-medium leading-[1.13] text-[#A3342D] sm:text-[47px] sm:leading-[53.11px]">
              How Pawparazzi’s Pet Photoshoot Process Works
            </h2>
            <p className="mx-auto mt-3 max-w-[720px] font-sans text-[16px] leading-[26px] text-[#86898C]">
              From your first enquiry to receiving your Memory Box, here’s what
              your Pawparazzi journey looks like.
            </p>
          </div>

          <div className="mt-12 space-y-10">
            {PHASES.map((phase, idx) => {
              const reversed = idx === 1;
              return (
                <div
                  key={phase.phase}
                  className="grid grid-cols-1 items-center gap-8 rounded-[16px] border border-[#E5E5DC] bg-[#F9F9F1] p-6 lg:grid-cols-12 lg:p-8"
                >
                  <div
                    className={`rounded-[12px] bg-[#A3342D] p-7 text-white lg:col-span-5 ${
                      reversed ? "lg:order-2" : ""
                    }`}
                  >
                    <p className="font-heading text-[13px] font-medium uppercase tracking-[1px] text-[#FBCBA4]">
                      {phase.phase}
                    </p>
                    <h3 className="mt-2 font-heading text-[26px] font-medium leading-[32px] text-white sm:text-[32px]">
                      {phase.subtitle}
                    </h3>
                  </div>

                  <div
                    className={`space-y-4 lg:col-span-7 ${
                      reversed ? "lg:order-1" : ""
                    }`}
                  >
                    {phase.steps.map((s) => (
                      <div key={s.title} className="rounded-[10px] bg-white p-4">
                        <h6 className="font-heading text-[17px] font-medium text-[#A3342D]">
                          {s.title}
                        </h6>
                        <p className="mt-1 font-sans text-[15px] leading-[24px] text-[#86898C]">
                          {s.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Photography Packages (Centered, + GST on Pkg 2/3, No Popular badge/buttons) */}
      <section className="bg-[#F1E8DB] py-[60px] lg:py-[100px]">
        <div className="p6-section-px">
          <div className="text-center">
            <p className="font-heading text-[14px] font-medium uppercase tracking-[1px] text-[#A3342D]">
              SERVICES &amp; PRICING
            </p>
            <h2 className="mt-3 font-heading text-[31px] font-medium leading-[1.13] text-[#A3342D] sm:text-[47px] sm:leading-[53.11px]">
              Pet Photography Packages in Hyderabad
            </h2>
            <p className="mx-auto mt-3 max-w-[740px] font-sans text-[16px] leading-[26px] text-black">
              Every package includes a special Pawparazzi Memory Box with
              frames, prints of your favourite photos, and a whole bunch of
              goodies for your star models. (+ GST)
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-[30px] md:grid-cols-3">
            {PHOTOGRAPHY_PACKAGES.map((pkg, idx) => (
              <div
                key={pkg.name}
                className="overflow-hidden rounded-[16px] border-[0.5px] border-[#86898C] bg-white"
              >
                <div className="bg-[#A3342D] px-6 py-7 text-white">
                  <h4 className="font-heading text-[22px] font-medium text-white">
                    {pkg.name}
                  </h4>
                  <p className="mt-3 font-heading text-[42px] font-medium leading-none text-white lg:text-[48px]">
                    {pkg.price}
                  </p>
                  {idx > 0 && (
                    <p className="mt-2 font-sans text-[13px] text-[#FBCBA4]">
                      + GST
                    </p>
                  )}
                </div>
                <ul className="space-y-3 p-6 font-sans text-[15px] text-black">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 shrink-0 text-[#A3342D]" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What You Can Expect: Left 301px Heading + Right 2-Col 35px H3 Cards */}
      <section className="bg-white py-[60px] lg:py-[90px]">
        <div className="p6-section-px flex flex-col gap-10 lg:flex-row">
          <div className="shrink-0 lg:w-[301px]">
            <h2 className="font-heading text-[31px] font-medium leading-[1.13] text-[#A3342D] sm:text-[47px] sm:leading-[53.11px]">
              What You Can Expect from Pawparazzi
            </h2>
          </div>
          <div className="grid flex-1 grid-cols-1 gap-6 md:grid-cols-2">
            {PROMISES.map((item) => (
              <div
                key={item.title}
                className="rounded-[16px] border border-[#E5E5DC] bg-[#F9F9F1] p-7"
              >
                <h3 className="font-heading text-[26px] font-medium leading-[1.18] text-[#A3342D] md:text-[35px] md:leading-[40.25px]">
                  {item.title}
                </h3>
                <p className="mt-3 font-sans text-[16px] leading-[26px] text-[#86898C]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio 13-Slide Carousel (No Extra Heading) */}
      <section className="bg-[#F9F9F1] py-[60px] lg:py-[90px]">
        <div className="p6-section-px">
          <PhotographyPortfolioSlider slides={PORTFOLIO_13} />
        </div>
      </section>

      <TeamSection
        heading="A Family That Loves Pets as Much as You Do"
        closingNote="When you bring your pet to Pawparazzi Madhapur, you’re trusting fellow pet parents."
      />

      {/* Flexible Payment Options */}
      <section className="bg-[#F1E8DB] py-[60px] lg:py-[90px]">
        <div className="p6-section-px">
          <div className="text-center">
            <h2 className="font-heading text-[31px] font-medium leading-[1.13] text-[#A3342D] sm:text-[47px] sm:leading-[53.11px]">
              We Have Flexible Payment Options for Photography Shoot
            </h2>
            <p className="mx-auto mt-3 max-w-[760px] font-sans text-[16px] leading-[26px] text-black">
              Pawparazzi is a luxury photography company. While our pricing is
              premium, our quality and service remain the same for every
              client.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="rounded-[16px] bg-white p-7">
              <h4 className="font-heading text-[22px] font-medium text-[#A3342D]">
                Non-Inclusions
              </h4>
              <p className="mt-2 font-sans text-[15px] text-[#86898C]">
                As per our policy, the following are not included:
              </p>
              <ul className="mt-4 space-y-2 font-sans text-[15px] text-black">
                {NON_INCLUSIONS.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#A3342D]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[16px] bg-white p-7">
              <p className="font-heading text-[13px] font-medium uppercase tracking-[1px] text-[#A3342D]">
                OPTION 1: UPFRONT PAYMENT
              </p>
              <p className="mt-4 font-sans text-[16px] leading-[26px] text-black">
                Pay in two parts: 50% at booking and 50% after the shoot. Balance
                can be paid in cash or online.
              </p>
            </div>

            <div className="rounded-[16px] bg-white p-7">
              <p className="font-heading text-[13px] font-medium uppercase tracking-[1px] text-[#A3342D]">
                OPTION 2: EMI PAYMENT STRUCTURE
              </p>
              <p className="mt-4 font-sans text-[15px] text-[#86898C]">
                We offer a 3-part payment plan:
              </p>
              <ul className="mt-3 space-y-2 font-sans text-[15px] text-black">
                <li>1st Installment (Month 1) — 65%</li>
                <li>2nd Installment (Month 2) — 25%</li>
                <li>3rd Installment (Month 3) — 10%</li>
              </ul>
              <p className="mt-4 font-sans text-[14px] text-[#86898C]">
                Final photos are delivered after full payment.
              </p>
            </div>
          </div>
        </div>
      </section>

      <ReviewsSection
        eyebrow="WHAT PET PARENTS SAY"
        heading="Trusted Across Hyderabad"
      />

      {/* Find Pawparazzi Near You (3 Stacked Location Rows) */}
      <section className="bg-white py-[55px] lg:py-[80px]">
        <div className="p6-section-px">
          <h1 className="text-center font-heading text-[36px] font-medium leading-[1.1] tracking-[-0.02em] text-[#A3342D] lg:text-left lg:text-[57px] lg:leading-[62.985px]">
            Find Pawparazzi Near You
          </h1>
          <div className="mt-10 divide-y divide-[#86898C] border-b border-t border-[#86898C]">
            {LOCATIONS.map((loc) => (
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

      {/* Full-Width Black Cross-Sell Banner */}
      <section className="bg-black py-16 text-white">
        <div className="p6-section-px flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <h2 className="font-heading text-[31px] font-medium text-white sm:text-[47px]">
              Pet Grooming Services
            </h2>
            <p className="mt-3 max-w-[650px] font-sans text-[16px] text-white/90">
              Look good on camera with a clean coat, new haircut &amp; relaxed
              fur-baby.
            </p>
            <p className="mt-1 font-sans text-[15px] text-[#FBCBA4]">
              Best done 1–2 days before photoshoot.
            </p>
          </div>
          <Link
            href="/pet-grooming"
            className="inline-block shrink-0 rounded-[10px] bg-[#A3342D] px-[40px] py-[18px] font-heading text-[16px] font-medium text-white hover:bg-[#911B13]"
          >
            Explore Grooming
          </Link>
        </div>
      </section>

      <section className="bg-white py-[60px]">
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
              src="/wp-content/uploads/elementor/thumbs/IMG_8971-scaled-rnwuihe4coxikvl08qyszmfqhslo3ejjbnr3wf2f0o.png"
              alt="Pet portrait session at Pawparazzi"
              className="w-full rounded-[16px] object-cover"
            />
          </div>
          <div className="lg:col-span-7">
            <h2 className="font-heading text-[31px] font-medium leading-[1.13] text-[#A3342D] sm:text-[47px] sm:leading-[53.11px]">
              Your Pet Won’t Stay This Cute Forever. Capture Them Beautifully
              Today.
            </h2>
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
                Book Photoshoot
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
