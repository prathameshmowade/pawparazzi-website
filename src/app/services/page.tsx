import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore pet grooming, luxury spa, retail shopping, and professional pet photography services offered by Pawparazzi in Hyderabad.",
};

export default function ServicesPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-white py-[65px] lg:py-[110px]">
        <div className="p6-section-px text-center">
          <p className="font-heading text-[14px] font-medium uppercase leading-[14px] tracking-[1px] text-[#A3342D]">
            OUR SERVICES
          </p>
          <h1 className="mx-auto mt-3 max-w-[900px] font-heading text-[36px] font-medium leading-[1.1] tracking-[-0.02em] text-[#A3342D] lg:text-[57px] lg:leading-[62.985px]">
            Pet Services in Hyderabad Offered by Pawparazzi
          </h1>
          <p className="mx-auto mt-5 max-w-[680px] font-sans text-[16px] leading-[26px] text-[#86898C]">
            Get your pet pampered, relaxed, and photographed beautifully — all
            in one calm, pet-first visit.
          </p>
        </div>
      </section>

      {/* Main Service Cards */}
      <section className="bg-white pb-[75px] lg:pb-[110px]">
        <div className="p6-section-px grid grid-cols-1 gap-[30px] md:grid-cols-2">
          <Link
            href="/pet-grooming"
            className="group overflow-hidden rounded-[16px] border border-[#E5E5DC] bg-white shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="aspect-[16/10] overflow-hidden bg-[#F1E8DB]">
              <img
                src="/wp-content/uploads/2026/03/DSC08976-copy.jpg"
                alt="Pet Grooming at Pawparazzi"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="p-8">
              <span className="font-heading text-[14px] font-medium uppercase tracking-[1px] text-[#A3342D]">
                01 / Grooming &amp; Spa
              </span>
              <h4 className="mt-2 font-heading text-[23px] font-medium leading-[28px] text-[#A3342D]">
                Pet Grooming
              </h4>
              <p className="mt-3 font-sans text-[16px] leading-[26px] text-[#86898C]">
                Gentle, stress-free grooming sessions with deep cleansing baths,
                breed-specific styling, nail clipping, ear &amp; teeth cleaning, and
                live CCTV visibility. Services starting from ₹250.
              </p>
              <span className="mt-5 inline-flex items-center gap-2 font-heading text-[15px] font-medium text-[#A3342D]">
                Explore Pet Grooming
                <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          </Link>

          <Link
            href="/pet-photography"
            className="group overflow-hidden rounded-[16px] border border-[#E5E5DC] bg-white shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="aspect-[16/10] overflow-hidden bg-[#F1E8DB]">
              <img
                src="/wp-content/uploads/2026/03/IMG_9365_Original1-scaled.jpg"
                alt="Professional Pet Photography at Pawparazzi"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="p-8">
              <span className="font-heading text-[14px] font-medium uppercase tracking-[1px] text-[#A3342D]">
                02 / Timeless Portraits
              </span>
              <h4 className="mt-2 font-heading text-[23px] font-medium leading-[28px] text-[#A3342D]">
                Pet Photography
              </h4>
              <p className="mt-3 font-sans text-[16px] leading-[26px] text-[#86898C]">
                Studio &amp; outdoor pet photoshoots, birthday celebrations, and
                family portraits that preserve your bond forever. Packages from
                ₹19,500/- with archival prints and Memory Box.
              </p>
              <span className="mt-5 inline-flex items-center gap-2 font-heading text-[15px] font-medium text-[#A3342D]">
                Explore Pet Photography
                <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* Full-Width Dark Photo Banner */}
      <section
        className="relative flex min-h-[340px] items-center justify-center bg-cover bg-center py-20 lg:min-h-[38vw]"
        style={{
          backgroundImage:
            "url('/wp-content/uploads/2026/03/DSC06620-copy1-scaled-e1772702818136.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/55" />
        <div className="p6-section-px relative z-10 text-center">
          <h2 className="mx-auto max-w-[900px] font-heading text-[31px] font-medium leading-[1.13] text-white sm:text-[47px] sm:leading-[53.11px]">
            Get your pet pampered, relaxed, and photographed beautifully, all in
            one visit.
          </h2>
          <div className="mt-8">
            <a
              href={SITE_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-[10px] bg-[#A3342D] px-[40px] py-[18px] font-heading text-[16px] font-medium leading-[19px] text-white transition-colors hover:bg-[#911B13]"
            >
              Book Appointment
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
