import type { Metadata } from "next";
import { Check } from "lucide-react";
import { TeamSection } from "@/components/TeamSection";
import { BookingCtaBanner } from "@/components/BookingCtaBanner";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Pawparazzi is a P6 Ventures family-run pet wellness brand built by Pratap, Poonam, Prathima, Prajwal, Pax & Prancer in Hyderabad.",
};

const STORY_GALLERY = [
  {
    src: "/wp-content/uploads/elementor/thumbs/DSC_0163-5_Original-scaled-e1772281524295-rnwui7zomkdfh6drt6xblgpkm34cowpgj6unul7jno.webp",
    alt: "Pax portrait",
  },
  {
    src: "/wp-content/uploads/elementor/thumbs/IMG-20150622-WA0001_Original-rnwuigg8y0386o4cn90jrxzwh82gy28wi90m8s3m48.jpg",
    alt: "Bringing Pax home in 2015",
  },
  {
    src: "/wp-content/uploads/elementor/thumbs/12345999_972924202799810_872844347_n_Original-rnwui8xjfbsxlsf9v5rj7zw7q53j8hf1t7sqekeri0.jpg",
    alt: "Pax growing up",
  },
  {
    src: "/wp-content/uploads/elementor/thumbs/IMG_3100_Original-scaled-rnwuigg83axq22eqk0eqaot1r34bvtzwdzszxsrk3g.jpg",
    alt: "Pax memories",
  },
  {
    src: "/wp-content/uploads/elementor/thumbs/Pax-Original-rnwui8xiteepsscenpby5yh17gzpwlt6vbi5bv65hg.jpg",
    alt: "Pax remembrance portrait",
  },
  {
    src: "/wp-content/uploads/elementor/thumbs/DSC_0213-2_Original-scaled-rnwuigg8y0386o4cn90jrxzwh82gy28wi90m8s3m48.webp",
    alt: "Pax smiling",
  },
];

const BELIEFS = [
  {
    title: "Pets Are Family",
    description: "We treat every pet like one of our own.",
  },
  {
    title: "Care Over Speed",
    description: "We never rush sessions. Your pet’s comfort comes first.",
  },
  {
    title: "Quality Without Compromise",
    description:
      "From grooming products to spa treatments to pet store brands, we choose only what we would use for our own pets.",
  },
  {
    title: "Community and Homegrown Love",
    description:
      "We proudly support indie and homegrown pet brands that share our values of safety, quality, and care.",
  },
];

export default function AboutUsPage() {
  return (
    <div>
      {/* Clean Intro */}
      <section className="bg-white py-[65px] lg:py-[100px]">
        <div className="p6-section-px grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-heading text-[14px] font-medium uppercase tracking-[1px] text-[#A3342D]">
              Where Love for Pets Becomes a Promise of Care
            </p>
            <h1 className="mt-3 font-heading text-[36px] font-medium leading-[1.1] tracking-[-0.02em] text-[#A3342D] lg:text-[57px] lg:leading-[62.985px]">
              Who Are We?
            </h1>
            <div className="mt-5 space-y-4 font-sans text-[16px] leading-[26px] text-[#86898C]">
              <p>
                <strong className="font-semibold text-black">PAWPARAZZI</strong>{" "}
                is a P6 Ventures family-run venture and our name comes from our
                own names: Pratap, Poonam, Prathima, Prajwal, Pax &amp; Prancer.
              </p>
              <p>
                We didn’t sit in a boardroom to create Pawparazzi. We came
                together around our pets.
              </p>
              <p>
                Like most pet parents, we worried when our pets were anxious at
                salons, uncomfortable during grooming, or treated like just
                another booking slot. That’s how Pawparazzi was born — not as a
                business first, but as a home for pets and the people who love
                them.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[16px] border border-[#E5E5DC] bg-white p-4">
              <img
                src="/wp-content/uploads/elementor/thumbs/DSC05612-copy_Original-2-scaled-e1777270213125-rnwui9vihl0iu0d4pebarwv4uq9md3cua0aqiet8hs.jpg"
                alt="The family behind Pawparazzi"
                className="aspect-[4/3] w-full rounded-[12px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width Brand Red (#A3342D) Our Story Section */}
      <section className="bg-[#A3342D] py-[65px] text-white lg:py-[100px]">
        <div className="p6-section-px">
          <div className="max-w-[820px]">
            <h2 className="font-heading text-[31px] font-medium leading-[1.13] text-white sm:text-[47px] sm:leading-[53.11px]">
              Our Story
            </h2>
            <div className="mt-6 space-y-4 font-sans text-[16px] leading-[26px] text-white/90">
              <p>
                My whole life I begged my parents for a dog and they kept
                telling me that when I turned 13 I would be able to take care of
                one and that’s when they would get me one.
              </p>
              <p>
                In 2015, when I started college we were finally able to bring
                home this cute little bundle of joy who we named Pax. He was the
                best dog ever. True to his name, he brought peace and joy into
                every corner of our home.
              </p>
              <p>
                In September 2017, Pax passed away after undergoing a surgery.
                Being a photographer, I loved taking his photographs and took
                thousands of them which helped us hold onto his warmth.
              </p>
              <p>
                Pawparazzi was started soon after Pax passed, with the idea that
                we would help families capture precious moments of their pets —
                moments which will then become memories to hold onto forever.
              </p>
              <p>
                Losing Pax, my two-and-a-half-year-old dog, was one of the
                hardest periods of my life. I went back to the photographs.
                Frame by frame, moment by moment, something softened. The grief
                didn’t disappear, but it changed shape. The memories became
                something I could live inside again.
              </p>
              <p className="font-medium text-white">
                In every way, Pawparazzi exists because of that realisation.
                Photography for me stopped being about images a long time ago.
                It became about remembrance, about giving people a way to
                revisit love, not just loss.
              </p>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {STORY_GALLERY.map((img) => (
              <div
                key={img.src}
                className="aspect-square overflow-hidden rounded-[12px] border border-white/20 bg-white/10"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet the Hearts Behind Pawparazzi */}
      <TeamSection heading="Meet the Hearts Behind Pawparazzi" showBio />

      {/* Our Pet, Our Teacher */}
      <section className="bg-white py-[60px] lg:py-[90px]">
        <div className="p6-section-px grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="font-heading text-[31px] font-medium leading-[1.13] text-[#A3342D] sm:text-[47px] sm:leading-[53.11px]">
              Our Pet, Our Teacher
            </h2>
            <div className="mt-5 space-y-3 font-sans text-[16px] leading-[26px] text-[#86898C]">
              <p>Our own pets taught us what care should look like.</p>
              <p>They taught us that trust is built slowly.</p>
              <p>That anxious pets need patience, not pressure.</p>
              <p>That senior pets need gentleness, not rushing.</p>
              <p>
                That every pet — indie, pedigree, big, small — deserves the same
                respect.
              </p>
              <p className="font-medium text-black">
                That’s why every Pawparazzi experience is designed around how
                pets feel, not just how they look.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:col-span-6">
            <img
              src="/wp-content/uploads/2026/02/5-Spa-Day-Goldie-copy-1-scaled.jpg"
              alt="Golden retriever spa day"
              className="aspect-[4/5] w-full rounded-[12px] object-cover"
            />
            <img
              src="/wp-content/uploads/2026/02/DSC04262-copy1-scaled.jpg"
              alt="Calm pet care at Pawparazzi"
              className="aspect-[4/5] w-full rounded-[12px] object-cover"
            />
          </div>
        </div>
      </section>

      {/* Warm Beige (#F1E8DB) Our Vision Quote Section */}
      <section className="bg-[#F1E8DB] py-[60px] lg:py-[90px]">
        <div className="p6-section-px grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div>
            <p className="font-heading text-[14px] font-medium uppercase tracking-[1px] text-[#A3342D]">
              Our Vision
            </p>
            <h3 className="mt-3 font-heading text-[28px] font-medium leading-[34px] text-[#A3342D] lg:text-[35px] lg:leading-[40px]">
              To build a world where pets are deeply understood, celebrated, and
              treated as family while uplifting indie &amp; homegrown brands.
            </h3>
            <p className="mt-5 font-heading text-[16px] font-medium text-black">
              We envision a future where:
            </p>
            <ul className="mt-3 space-y-2.5 font-sans text-[16px] leading-[26px] text-black/80">
              {[
                "Pets are never rushed or frightened during care",
                "Pet parents have one trusted place for grooming, wellness, shopping, and memories",
                "Indie and homegrown pet brands are supported and made accessible",
                "Every pet visit feels calm, safe, and positive",
              ].map((v) => (
                <li key={v} className="flex items-start gap-2.5">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#A3342D]" />
                  <span>{v}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[16px] bg-white p-8 sm:p-10">
            <p className="font-heading text-[14px] font-medium uppercase tracking-[1px] text-[#A3342D]">
              Our Mission
            </p>
            <h3 className="mt-3 font-heading text-[24px] font-medium leading-[30px] text-[#A3342D] lg:text-[30px] lg:leading-[36px]">
              Create meaningful, joy-filled experiences for pets and their
              people by treating every pet like family.
            </h3>
            <p className="mt-5 font-heading text-[16px] font-medium text-black">
              We aim to deliver:
            </p>
            <ul className="mt-3 space-y-2.5 font-sans text-[16px] leading-[26px] text-[#86898C]">
              {[
                "Gentle, stress-free grooming",
                "Real wellness through spa therapies",
                "Thoughtfully curated indie and homegrown pet products",
                "Beautiful pet photography that preserves memories",
                "Warm, respectful handling for every pet, every time",
              ].map((m) => (
                <li key={m} className="flex items-start gap-2.5">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#A3342D]" />
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* What We Believe In */}
      <section className="bg-white py-[60px] lg:py-[90px]">
        <div className="p6-section-px">
          <h2 className="font-heading text-[31px] font-medium leading-[1.13] text-[#A3342D] sm:text-[47px] sm:leading-[53.11px]">
            What We Believe In
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-[30px] sm:grid-cols-2 lg:grid-cols-4">
            {BELIEFS.map((b) => (
              <div
                key={b.title}
                className="rounded-[16px] border border-[#E5E5DC] bg-[#F9F9F1] p-6"
              >
                <h3 className="font-heading text-[24px] font-medium leading-[30px] text-[#A3342D]">
                  {b.title}
                </h3>
                <p className="mt-2 font-sans text-[16px] leading-[26px] text-[#86898C]">
                  {b.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BookingCtaBanner />
    </div>
  );
}
