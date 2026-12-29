"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { GOOGLE_REVIEWS } from "@/data/site";

interface ReviewsSectionProps {
  eyebrow?: string;
  heading?: string;
}

export function ReviewsSection({
  eyebrow,
  heading = "Loved by Hyderabad Pet Parents",
}: ReviewsSectionProps) {
  const [startIdx, setStartIdx] = useState(0);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const total = GOOGLE_REVIEWS.length;

  const visibleDesktop = [0, 1, 2, 3].map(
    (offset) => GOOGLE_REVIEWS[(startIdx + offset) % total]
  );

  function renderCard(rev: (typeof GOOGLE_REVIEWS)[number]) {
    const isLong = rev.text.length > 140;
    const isOpen = !!expanded[rev.author];
    const displayText =
      isLong && !isOpen ? `${rev.text.slice(0, 140).trim()}...` : rev.text;

    return (
      <article
        key={rev.author}
        className="flex min-h-[234px] flex-col justify-between rounded-[12px] bg-white p-[18px] shadow-[1px_4px_10px_rgba(0,0,0,0.1),0_0_2px_rgba(0,0,0,0.05)] transition-transform duration-300 hover:-translate-y-0.5"
      >
        <div>
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-3">
              <div className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[30px] bg-[#A3342D] font-heading text-[15px] font-bold uppercase text-white">
                {rev.author.charAt(0)}
              </div>
              <div>
                <p className="font-sans text-[14px] font-semibold leading-tight text-black">
                  {rev.author}
                </p>
                <p className="mt-0.5 font-sans text-[11px] text-[#86898C]">
                  {rev.date}
                </p>
              </div>
            </div>
            {/* Google G Icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="20"
              height="20"
              aria-hidden="true"
            >
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
          </div>

          <div className="mt-3 flex items-center gap-1.5">
            <div className="flex items-center gap-0.5 text-[#F6BB06]">
              {Array.from({ length: rev.rating }).map((_, i) => (
                <Star key={i} className="h-[15px] w-[15px] fill-current" />
              ))}
            </div>
            <span
              className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#4285F4] text-[10px] font-bold text-white"
              title="Verified"
            >
              ✓
            </span>
          </div>

          <p className="mt-3 whitespace-pre-line font-sans text-[14px] leading-[22px] text-[#333333]">
            {displayText}
          </p>
        </div>

        {isLong && (
          <button
            type="button"
            onClick={() =>
              setExpanded((prev) => ({ ...prev, [rev.author]: !prev[rev.author] }))
            }
            className="mt-2 self-start font-sans text-[13px] font-medium text-[#86898C] hover:text-black"
          >
            {isOpen ? "Hide" : "Read more"}
          </button>
        )}
      </article>
    );
  }

  return (
    <section className="bg-white py-[50px] lg:py-[5vw]">
      <div className="p6-section-px">
        {eyebrow && (
          <h6 className="mb-3 text-center font-heading text-[13px] font-medium uppercase leading-[1em] tracking-[1px] text-[#A3342D] md:text-[14px]">
            {eyebrow}
          </h6>
        )}
        <h2 className="mb-[30px] text-center font-heading text-[31px] font-medium leading-[1.13] text-[#A3342D] sm:mb-[40px] sm:text-[47px] sm:leading-[53.11px] xl:mb-[55px]">
          {heading}
        </h2>

        {/* Trustindex 2-Column Layout: Left Summary + Right Cards Carousel */}
        <div className="flex flex-col items-center gap-6 xl:flex-row xl:items-center">
          {/* Left Summary */}
          <div className="flex shrink-0 flex-col items-center text-center xl:w-[175px]">
            <p className="font-sans text-[24px] font-bold tracking-wide text-black">
              EXCELLENT
            </p>
            <div className="mt-2 flex items-center gap-1 text-[#F6BB06]">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-[22px] w-[22px] fill-current" />
              ))}
            </div>
            <p className="mt-2 font-sans text-[14px] text-[#333333]">
              Based on <strong>61 reviews</strong>
            </p>
            <div className="mt-2 font-sans text-[18px] font-semibold tracking-tight">
              <span className="text-[#4285F4]">G</span>
              <span className="text-[#EA4335]">o</span>
              <span className="text-[#FBBC05]">o</span>
              <span className="text-[#4285F4]">g</span>
              <span className="text-[#34A853]">l</span>
              <span className="text-[#EA4335]">e</span>
            </div>
          </div>

          {/* Right Carousel */}
          <div className="relative w-full flex-1">
            <div className="hidden grid-cols-4 gap-4 xl:grid">
              {visibleDesktop.map((rev) => renderCard(rev))}
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:hidden">
              {renderCard(GOOGLE_REVIEWS[startIdx])}
              <div className="hidden md:block">
                {renderCard(GOOGLE_REVIEWS[(startIdx + 1) % total])}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setStartIdx((i) => (i - 1 + total) % total)}
              aria-label="Previous reviews"
              className="hidden h-[30px] w-[30px] -translate-y-1/2 items-center justify-center rounded-[15px] bg-white text-black shadow-[0_2px_8px_rgba(0,0,0,0.15)] transition-colors hover:text-[#A3342D] md:absolute md:-left-3 md:top-1/2 md:flex"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setStartIdx((i) => (i + 1) % total)}
              aria-label="Next reviews"
              className="hidden h-[30px] w-[30px] -translate-y-1/2 items-center justify-center rounded-[15px] bg-white text-black shadow-[0_2px_8px_rgba(0,0,0,0.15)] transition-colors hover:text-[#A3342D] md:absolute md:-right-3 md:top-1/2 md:flex"
            >
              <ChevronRight className="h-4 w-4" />
            </button>

            {/* Mobile Trustindex-style Horizontal Progress Bar */}
            <div className="mt-4 flex items-center gap-3 md:hidden">
              <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-[#E5E5DC]">
                <div
                  className="h-full rounded-full bg-[#86898C] transition-all duration-300"
                  style={{ width: `${((startIdx + 1) / total) * 100}%` }}
                />
              </div>
              <button
                type="button"
                onClick={() => setStartIdx((i) => (i + 1) % total)}
                aria-label="Next review"
                className="font-sans text-[12px] font-medium text-[#86898C]"
              >
                {startIdx + 1}/{total} →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
