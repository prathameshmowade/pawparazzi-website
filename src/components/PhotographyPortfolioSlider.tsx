"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface SlideItem {
  src: string;
  alt: string;
}

export function PhotographyPortfolioSlider({ slides }: { slides: SlideItem[] }) {
  const [index, setIndex] = useState(0);
  const total = slides.length;

  function prev() {
    setIndex((i) => (i - 1 + total) % total);
  }

  function next() {
    setIndex((i) => (i + 1) % total);
  }

  return (
    <div className="relative mx-auto max-w-[960px]">
      <div className="relative aspect-[3/2] overflow-hidden rounded-[12px] bg-[#F1E8DB]">
        <img
          src={slides[index].src}
          alt={slides[index].alt}
          className="h-full w-full object-cover transition-opacity duration-300"
        />

        <button
          type="button"
          onClick={prev}
          aria-label="Previous slide"
          className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-black shadow transition-colors hover:bg-white"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <button
          type="button"
          onClick={next}
          aria-label="Next slide"
          className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-black shadow transition-colors hover:bg-white"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <p className="mt-3 text-center font-sans text-[14px] font-medium text-[#86898C]">
        {index + 1} / {total}
      </p>
    </div>
  );
}
