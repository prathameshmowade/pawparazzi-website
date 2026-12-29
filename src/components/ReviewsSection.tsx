"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { GOOGLE_REVIEWS } from "@/data/site";

interface ReviewsSectionProps {
  eyebrow?: string;
  heading?: string;
}

export function ReviewsSection({
  heading = "Loved by Hyderabad Pet Parents",
}: ReviewsSectionProps) {
  const [startIdx, setStartIdx] = useState(0);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const total = GOOGLE_REVIEWS.length;

  const visibleDesktop = [0, 1, 2, 3].map(
    (offset) => GOOGLE_REVIEWS[(startIdx + offset) % total]
  );

  function renderCard(rev: (typeof GOOGLE_REVIEWS)[number]) {
    const isLong = rev.text.length > 130;
    const isOpen = !!expanded[rev.author];
    const displayText =
      isLong && !isOpen ? `${rev.text.slice(0, 130).trim()}...` : rev.text;

    return (
      <article
        key={rev.author}
        className="flex flex-col justify-between rounded-[12px] border border-[#E5E5DC] bg-[#F9F9F1] p-5"
      >
        <div>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#A3342D] font-heading text-sm font-bold text-white uppercase">
                {rev.author.charAt(0)}
              </div>
              <div>
                <p className="font-heading text-[14px] font-semibold leading-tight text-black">
                  {rev.author}
                </p>
                <div className="mt-1 flex items-center gap-0.5 text-[#F6BB06]">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
              </div>
            </div>
            <span className="font-heading text-xs font-bold text-[#4285F4]">G</span>
          </div>

          <p className="mt-3 font-sans text-[14px] leading-[22px] text-[#333333]">
            {displayText}
          </p>
        </div>

        {isLong && (
          <button
            type="button"
            onClick={() =>
              setExpanded((prev) => ({ ...prev, [rev.author]: !prev[rev.author] }))
            }
            className="mt-2 self-start font-sans text-[13px] font-medium text-[#86898C] hover:text-[#A3342D]"
          >
            {isOpen ? "Hide" : "Read more"}
          </button>
        )}
      </article>
    );
  }

  return (
    <section className="bg-white py-[60px] lg:py-[100px]">
      <div className="p6-section-px">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <h2 className="font-heading text-[31px] font-medium leading-[1.13] text-[#A3342D] sm:text-[47px] sm:leading-[53.11px]">
            {heading}
          </h2>

          <div className="flex items-center gap-3 rounded-xl border border-[#E5E5DC] bg-[#F9F9F1] px-4 py-2.5">
            <span className="font-heading text-[15px] font-bold text-black">
              EXCELLENT
            </span>
            <div className="flex items-center gap-0.5 text-[#F6BB06]">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <span className="font-sans text-[13px] text-[#86898C]">
              Based on <strong className="text-black">61 reviews</strong>
            </span>
          </div>
        </div>

        {/* Desktop 4-col view + Mobile 1-col view */}
        <div className="relative mt-8">
          <div className="hidden grid-cols-4 gap-4 xl:grid">
            {visibleDesktop.map((rev) => renderCard(rev))}
          </div>
          <div className="grid grid-cols-1 gap-4 xl:hidden">
            {renderCard(GOOGLE_REVIEWS[startIdx])}
          </div>

          <div className="mt-6 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setStartIdx((i) => (i - 1 + total) % total)}
              aria-label="Previous reviews"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E5DC] text-black transition-colors hover:border-[#A3342D] hover:text-[#A3342D]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setStartIdx((i) => (i + 1) % total)}
              aria-label="Next reviews"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E5DC] text-black transition-colors hover:border-[#A3342D] hover:text-[#A3342D]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
