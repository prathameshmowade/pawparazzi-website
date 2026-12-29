import type { Metadata } from "next";
import Link from "next/link";
import { Check, MapPin } from "lucide-react";
import {
  LOCATIONS,
  PHOTOGRAPHY_GALLERY,
  PHOTOGRAPHY_PACKAGES,
  SITE_INFO,
} from "@/data/site";
import { TeamSection } from "@/components/TeamSection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { BookingCtaBanner } from "@/components/BookingCtaBanner";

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
      "Step 1: Questionnaire — A short form to understand your pet, your vision, and expectations.",
      "Step 2: Process Meeting — We explain the full process, timelines, and editing workflow, and finalize the contract.",
      "Step 3: Ideation — We plan the concept, locations, outfits, props, themes, and moodboard.",
    ],
  },
  {
    phase: "PHASE 2",
    subtitle: "PRODUCTION (Shoot Day)",
    steps: [
      "Step 1: Outfit Selection — Outfits are finalized a week before the shoot with our styling support.",
      "Step 2: Shoot Day — We follow your pet’s comfort and capture natural moments.",
      "Step 3: Payment — 50% at booking, 50% after the shoot (cash or online).",
    ],
  },
  {
    phase: "PHASE 3",
    subtitle: "POST-PRODUCTION (After the Shoot)",
    steps: [
      "Step 1: Photo Selection — We share a private gallery for you and your family to shortlist your favourite photos.",
      "Step 2: Editing Process — We edit your selected photos (leash removal, clean-ups, minor fixes) and deliver final images in 7–10 days.",
      "Step 3: Memory Box — Your edited photos are printed, framed, packed with goodies, and shipped in our Memory Box.",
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

export default function PetPhotographyPage() {
  return (
    <div>
      {/* Dark Photo Hero */}
      <section
        className="relative flex min-h-[300px] items-center bg-cover bg-center py-16 lg:min-h-[340px]"
        style={{
          backgroundImage:
            "url('/wp-content/uploads/2026/03/DSC08064-copy-scaled.webp')",
        }}
      >
        <div className="absolute inset-0 bg-black/55" />
        <div className="p6-section-px relative z-10 w-full text-white">
          <div className="flex items-center gap-2 font-heading text-[14px] font-medium uppercase tracking-[1px] text-[#FBCBA4]">
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <span>/</span>
            <span>Pet Photography</span>
          </div>
          <h2 className="mt-3 font-heading text-[36px] font-medium leading-[1.13] text-white sm:text-[47px] sm:leading-[53.11px]">
            Pet Photography
          </h2>
          <p className="mt-3 max-w-[680px] font-sans text-[16px] leading-[26px] text-white/90">
            When you are always taking your pet’s photos, who is taking your
            photo with them?
          </p>
        </div>
      </section>

      {/* Intro + ₹19,500/- Highlight */}
      <section className="bg-white py-[55px] lg:py-[90px]">
        <div className="p6-section-px grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="font-heading text-[34px] font-semibold leading-[1.1] tracking-[-0.02em] text-[#A3342D] lg:text-[52px]">
              Professional Pet Photography in Hyderabad
            </h1>
            <p className="mt-4 font-sans text-[16px] leading-[26px] text-[#86898C]">
              At Pawparazzi, we capture the relationship you share with your
              fur-baby through timeless portraiture for you to relive again
              &amp; again.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href={SITE_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-[6px] bg-[#A3342D] px-[25px] py-[12px] font-heading text-[16px] font-medium text-white hover:bg-[#911B13]"
              >
                Book Your Pet’s Session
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

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[16px] border-[0.5px] border-[#86898C] bg-white p-5">
              <img
                src="/wp-content/uploads/2026/03/DSC06620-copy-scaled.jpg"
                alt="Pawparazzi Pet Photography portrait"
                className="aspect-[4/3] w-full rounded-[12px] object-cover"
              />
              <div className="mt-4 flex items-center justify-between rounded-[12px] bg-[#F1E8DB] p-4">
                <div>
                  <p className="font-heading text-[12px] font-medium uppercase tracking-[1px] text-[#86898C]">
                    Packages from
                  </p>
                  <h3 className="font-heading text-[35px] font-medium leading-none text-[#A3342D]">
                    ₹19,500/-
                  </h3>
                </div>
                <a
                  href={SITE_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-[6px] bg-[#A3342D] px-5 py-2.5 font-heading text-[15px] font-medium text-white hover:bg-[#911B13]"
                >
                  Book Photoshoot
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Pet Photography */}
      <section className="bg-[#F9F9F1] py-[60px] lg:py-[90px]">
        <div className="p6-section-px">
          <p className="font-heading text-[14px] font-medium uppercase tracking-[1px] text-[#A3342D]">
            Give Your Pet the Care They Deserve
          </p>
          <h2 className="mt-3 font-heading text-[31px] font-medium leading-[1.13] text-[#A3342D] sm:text-[47px] sm:leading-[53.11px]">
            Because They Grow Up Faster Than We Expect
          </h2>
          <p className="mt-3 max-w-[740px] font-sans text-[16px] leading-[26px] text-[#86898C]">
            They won’t be young forever. Puppies grow. Seniors slow down. These
            moments deserve more than blurry phone pictures lost in a gallery of
            millions of photos.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-[30px] md:grid-cols-2">
            {WHY_PHOTOGRAPHY.map((item) => (
              <div
                key={item.title}
                className="rounded-[16px] border border-[#E5E5DC] bg-white p-7"
              >
                <h3 className="font-heading text-[24px] font-medium leading-[30px] text-black">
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

      {/* 3-Phase Process */}
      <section className="bg-white py-[60px] lg:py-[90px]">
        <div className="p6-section-px">
          <h2 className="font-heading text-[31px] font-medium leading-[1.13] text-[#A3342D] sm:text-[47px] sm:leading-[53.11px]">
            How Pawparazzi’s Pet Photoshoot Process Works
          </h2>
          <p className="mt-3 max-w-[720px] font-sans text-[16px] leading-[26px] text-[#86898C]">
            From your first enquiry to receiving your Memory Box, here’s what
            your Pawparazzi journey looks like.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-[30px] lg:grid-cols-3">
            {PHASES.map((phase) => (
              <div
                key={phase.phase}
                className="overflow-hidden rounded-[16px] border border-[#E5E5DC] bg-white"
              >
                <div className="bg-[#A3342D] px-6 py-5 text-white">
                  <p className="font-heading text-[12px] font-medium uppercase tracking-[1px] text-[#FBCBA4]">
                    {phase.phase}
                  </p>
                  <h3 className="mt-1 font-heading text-[24px] font-medium leading-[30px] text-white lg:text-[28px]">
                    {phase.subtitle}
                  </h3>
                </div>
                <ul className="space-y-3 p-6 font-sans text-[15px] leading-[24px] text-[#86898C]">
                  {phase.steps.map((s) => (
                    <li key={s} className="flex items-start gap-2.5">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[#A3342D]" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Photography Packages */}
      <section className="bg-[#F1E8DB] py-[60px] lg:py-[100px]">
        <div className="p6-section-px">
          <p className="font-heading text-[14px] font-medium uppercase tracking-[1px] text-[#A3342D]">
            SERVICES &amp; PRICING
          </p>
          <h2 className="mt-3 font-heading text-[31px] font-medium leading-[1.13] text-[#A3342D] sm:text-[47px] sm:leading-[53.11px]">
            Pet Photography Packages in Hyderabad
          </h2>
          <p className="mt-3 max-w-[740px] font-sans text-[16px] leading-[26px] text-black">
            Every package includes a special Pawparazzi Memory Box with frames,
            prints of your favourite photos, and a whole bunch of goodies for
            your star models. (+ 18% GST)
          </p>

          <div className="mt-10 grid grid-cols-1 gap-[30px] md:grid-cols-3">
            {PHOTOGRAPHY_PACKAGES.map((pkg) => (
              <div
                key={pkg.name}
                className="flex flex-col justify-between overflow-hidden rounded-[16px] border-[0.5px] border-[#86898C] bg-white"
              >
                <div>
                  <div className="bg-[#A3342D] px-6 py-7 text-white">
                    <div className="flex items-center justify-between">
                      <h4 className="font-heading text-[22px] font-medium text-white">
                        {pkg.name}
                      </h4>
                      {pkg.popular && (
                        <span className="rounded-full bg-[#FBCBA4] px-3 py-0.5 font-heading text-[11px] font-bold uppercase text-[#A3342D]">
                          Popular
                        </span>
                      )}
                    </div>
                    <p className="mt-3 font-heading text-[42px] font-medium leading-none text-white lg:text-[48px]">
                      {pkg.price}
                    </p>
                    <p className="mt-2 font-sans text-[13px] text-[#FBCBA4]">
                      + 18% GST
                    </p>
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

                <div className="px-6 pb-6">
                  <a
                    href={SITE_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block rounded-[6px] bg-[#A3342D] py-3 text-center font-heading text-[16px] font-medium text-white hover:bg-[#911B13]"
                  >
                    Book {pkg.name}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Promises */}
      <section className="bg-white py-[60px] lg:py-[90px]">
        <div className="p6-section-px">
          <h2 className="font-heading text-[31px] font-medium leading-[1.13] text-[#A3342D] sm:text-[47px] sm:leading-[53.11px]">
            What You Can Expect from Pawparazzi
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-[30px] sm:grid-cols-2 lg:grid-cols-3">
            {PROMISES.map((item) => (
              <div
                key={item.title}
                className="rounded-[16px] border border-[#E5E5DC] bg-[#F9F9F1] p-6"
              >
                <h3 className="font-heading text-[24px] font-medium leading-[30px] text-[#A3342D]">
                  {item.title}
                </h3>
                <p className="mt-2 font-sans text-[16px] leading-[26px] text-[#86898C]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="bg-[#F9F9F1] py-[60px] lg:py-[90px]">
        <div className="p6-section-px">
          <h2 className="font-heading text-[31px] font-medium leading-[1.13] text-[#A3342D] sm:text-[47px]">
            Real Bonds. Timeless Frames.
          </h2>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {PHOTOGRAPHY_GALLERY.map((photo) => (
              <div
                key={photo.src}
                className="group aspect-square overflow-hidden rounded-[12px] border border-[#E5E5DC] bg-white"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <TeamSection />
      <ReviewsSection />

      {/* 3-Location Block (Includes Banjara Hills) */}
      <section className="bg-white py-[50px]">
        <div className="p6-section-px">
          <h2 className="font-heading text-[31px] font-medium leading-[1.13] text-[#A3342D] sm:text-[47px]">
            Our Studios
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {LOCATIONS.map((loc) => (
              <div
                key={loc.slug}
                className="rounded-[16px] border border-[#E5E5DC] bg-[#F9F9F1] p-6"
              >
                <h3 className="font-heading text-[24px] font-medium text-black">
                  {loc.name}
                </h3>
                <p className="mt-3 flex items-start gap-2 font-sans text-[14px] leading-[22px] text-[#86898C]">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#A3342D]" />
                  {loc.address}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full-Width Black Cross-Sell Banner */}
      <section className="bg-black py-16 text-center text-white">
        <div className="p6-section-px">
          <h2 className="font-heading text-[31px] font-medium text-white sm:text-[47px]">
            Pet Grooming Services
          </h2>
          <p className="mx-auto mt-3 max-w-[600px] font-sans text-[16px] text-white/80">
            Get your fur-baby camera-ready with gentle, stress-free grooming
            before their portrait session.
          </p>
          <div className="mt-7">
            <Link
              href="/pet-grooming"
              className="inline-block rounded-[10px] bg-[#A3342D] px-[40px] py-[18px] font-heading text-[16px] font-medium text-white hover:bg-[#911B13]"
            >
              Explore Grooming
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-[60px]">
        <div className="p6-section-px">
          <h2 className="mb-8 text-center font-heading text-[31px] font-medium text-[#A3342D] sm:text-[47px]">
            Frequently Asked Questions
          </h2>
          <FaqAccordion />
        </div>
      </section>

      <BookingCtaBanner buttonText="Book Photoshoot" />
    </div>
  );
}
