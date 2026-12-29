import type { Metadata } from "next";
import Link from "next/link";
import { Camera, Check, Heart, Star } from "lucide-react";
import { PHOTOGRAPHY_GALLERY, PHOTOGRAPHY_PACKAGES, SITE_INFO } from "@/data/site";
import { TeamSection } from "@/components/TeamSection";
import { ReviewsSection } from "@/components/ReviewsSection";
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
      {/* Hero */}
      <section className="bg-brand-cream py-14 sm:py-20">
        <div className="mx-auto grid max-w-[1290px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-brand-primary">
              <Link href="/" className="hover:underline">
                Home
              </Link>
              <span>/</span>
              <span>Pet Photography</span>
            </div>
            <h1 className="mt-3 font-heading text-4xl font-bold leading-tight text-brand-primary sm:text-5xl">
              Professional Pet Photography in Hyderabad
            </h1>
            <p className="mt-4 text-lg font-medium text-black">
              When you are always taking your pet’s photos, who is taking your
              photo with them?
            </p>
            <p className="mt-3 text-base leading-relaxed text-brand-slate">
              At Pawparazzi, we capture the relationship you share with your
              fur-baby through timeless portraiture for you to relive again &
              again.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              {[
                "4.9 ★ Google Rating",
                "18,000+ Instagram Followers",
                "No Surprise Add-Ons",
              ].map((stat) => (
                <span
                  key={stat}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 font-heading text-xs font-semibold text-black shadow-sm"
                >
                  <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                  {stat}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={SITE_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-brand-primary px-8 py-3.5 font-heading text-base font-semibold text-white hover:bg-brand-hover"
              >
                Book Your Pet’s Session
              </a>
              <a
                href={SITE_INFO.portfolioHref}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-brand-primary px-7 py-3.5 font-heading text-base font-semibold text-brand-primary hover:bg-brand-primary hover:text-white"
              >
                View Portfolio
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-brand-border bg-white p-6 shadow-md">
              <img
                src="/wp-content/uploads/2026/03/DSC06620-copy-scaled.jpg"
                alt="Pawparazzi Pet Photography portrait"
                className="aspect-[4/3] w-full rounded-2xl object-cover"
              />
              <div className="mt-5 flex items-center justify-between rounded-2xl bg-brand-cream-soft p-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand-muted">
                    Packages from
                  </p>
                  <p className="font-heading text-3xl font-bold text-brand-primary">
                    ₹19,500/-
                  </p>
                </div>
                <a
                  href={SITE_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-brand-primary px-5 py-2.5 font-heading text-sm font-semibold text-white hover:bg-brand-hover"
                >
                  Book Photoshoot
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Pet Photography */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1290px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-3xl">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">
              Give Your Pet the Care They Deserve
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-black sm:text-4xl">
              Because They Grow Up Faster Than We Expect
            </h2>
            <p className="mt-3 text-base text-brand-slate">
              They won’t be young forever. Puppies grow. Seniors slow down.
              These moments deserve more than blurry phone pictures lost in a
              gallery of millions of photos.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {WHY_PHOTOGRAPHY.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-brand-border bg-brand-cream-soft/60 p-7"
              >
                <Camera className="h-6 w-6 text-brand-primary" />
                <h3 className="mt-3 font-heading text-xl font-bold text-black">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-slate">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="bg-brand-cream-soft py-16 sm:py-20">
        <div className="mx-auto max-w-[1290px] px-4 sm:px-6 lg:px-10">
          <div className="text-center">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">
              PORTFOLIO HIGHLIGHTS
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-black sm:text-4xl">
              Real Bonds. Timeless Frames.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {PHOTOGRAPHY_GALLERY.map((photo) => (
              <div
                key={photo.src}
                className="group aspect-square overflow-hidden rounded-2xl border border-brand-border bg-white"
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

      {/* 3-Phase Process */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1290px] px-4 sm:px-6 lg:px-10">
          <div className="text-center">
            <h2 className="font-heading text-3xl font-bold text-black sm:text-4xl">
              How Pawparazzi’s Pet Photoshoot Process Works
            </h2>
            <p className="mt-3 text-base text-brand-slate">
              From your first enquiry to receiving your Memory Box, here’s what
              your Pawparazzi journey looks like.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-3">
            {PHASES.map((phase) => (
              <div
                key={phase.phase}
                className="rounded-3xl border border-brand-border bg-brand-cream-soft/70 p-8"
              >
                <span className="font-heading text-xs font-bold uppercase tracking-widest text-brand-primary">
                  {phase.phase}
                </span>
                <h3 className="mt-2 font-heading text-xl font-bold text-black">
                  {phase.subtitle}
                </h3>
                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-brand-slate">
                  {phase.steps.map((s) => (
                    <li key={s} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="bg-brand-cream py-16 sm:py-20">
        <div className="mx-auto max-w-[1290px] px-4 sm:px-6 lg:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">
              SERVICES & PRICING
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-black sm:text-4xl">
              Pet Photography Packages in Hyderabad
            </h2>
            <p className="mt-3 text-base text-brand-slate">
              Every package includes a special Pawparazzi Memory Box with frames,
              prints of your favourite photos, and a whole bunch of goodies for
              your star models.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
            {PHOTOGRAPHY_PACKAGES.map((pkg) => (
              <div
                key={pkg.name}
                className={`flex flex-col justify-between rounded-3xl border p-8 shadow-sm ${
                  pkg.popular
                    ? "border-brand-primary bg-white ring-2 ring-brand-primary/20"
                    : "border-brand-border bg-white"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-heading text-lg font-bold text-black">
                      {pkg.name}
                    </h3>
                    {pkg.popular && (
                      <span className="rounded-full bg-brand-primary px-3 py-1 font-heading text-[11px] font-bold uppercase text-white">
                        Most Popular
                      </span>
                    )}
                  </div>
                  <p className="mt-4 font-heading text-4xl font-bold text-brand-primary">
                    {pkg.price}
                  </p>
                  <ul className="mt-6 space-y-3 border-t border-brand-border pt-6 text-sm text-neutral-800">
                    {pkg.features.map((f) => (
                      <li key={f} className="flex items-center gap-2.5">
                        <Check className="h-4 w-4 shrink-0 text-brand-primary" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={SITE_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 block rounded-full bg-brand-primary py-3 text-center font-heading text-sm font-semibold text-white hover:bg-brand-hover"
                >
                  Book {pkg.name}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What You Can Expect */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1290px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-3xl">
            <h2 className="font-heading text-3xl font-bold text-black sm:text-4xl">
              What You Can Expect from Pawparazzi
            </h2>
            <p className="mt-3 text-base text-brand-slate">
              Every Pawparazzi photoshoot comes with a promise because your
              memories and your pet’s comfort matter to us.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PROMISES.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-brand-border bg-brand-cream-soft/50 p-6"
              >
                <Heart className="h-5 w-5 text-brand-primary" />
                <h3 className="mt-3 font-heading text-lg font-bold text-black">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-slate">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TeamSection />
      <ReviewsSection />
      <BookingCtaBanner />
    </div>
  );
}
