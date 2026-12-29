"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { TRANSFORMATION_IMAGES } from "@/data/site";

interface TransformationsGalleryProps {
  heading?: string;
}

export function TransformationsGallery({
  heading = "Real pets. Real transformations.",
}: TransformationsGalleryProps) {
  const [index, setIndex] = useState(0);
  const total = TRANSFORMATION_IMAGES.length;

  function prev() {
    setIndex((i) => (i - 1 + total) % total);
  }

  function next() {
    setIndex((i) => (i + 1) % total);
  }

  const desktopSlides = [0, 1, 2].map(
    (offset) => TRANSFORMATION_IMAGES[(index + offset) % total]
  );

  return (
    <section className="bg-white py-[60px] lg:py-[100px]">
      <div className="p6-section-px">
        <h2 className="font-heading text-[14px] font-medium uppercase leading-[14px] tracking-[1px] text-[#A3342D]">
          RESULTS &amp; MOMENTS
        </h2>
        <h2 className="mt-3 font-heading text-[31px] font-medium leading-[1.13] text-[#A3342D] sm:text-[47px] sm:leading-[53.11px]">
          {heading}
        </h2>

        {/* Carousel Track */}
        <div className="relative mt-10">
          {/* Desktop: 3 portrait slides visible */}
          <div className="hidden grid-cols-3 gap-[30px] md:grid">
            {desktopSlides.map((img, idx) => (
              <div
                key={`${img.src}-${idx}`}
                className="aspect-[2/3] overflow-hidden rounded-[12px] bg-[#F1E8DB]"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
            ))}
          </div>

          {/* Mobile: 1 portrait slide visible */}
          <div className="md:hidden">
            <div className="aspect-[2/3] overflow-hidden rounded-[12px] bg-[#F1E8DB]">
              <img
                src={TRANSFORMATION_IMAGES[index].src}
                alt={TRANSFORMATION_IMAGES[index].alt}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Arrows */}
          <button
            type="button"
            onClick={prev}
            aria-label="Previous slide"
            className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-black shadow-md transition-colors hover:bg-[#A3342D] hover:text-white"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next slide"
            className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-black shadow-md transition-colors hover:bg-[#A3342D] hover:text-white"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Pagination Dots */}
        <div className="mt-6 flex items-center justify-center gap-2">
          {TRANSFORMATION_IMAGES.map((img, dotIdx) => (
            <button
              key={img.src}
              type="button"
              onClick={() => setIndex(dotIdx)}
              aria-label={`Go to slide ${dotIdx + 1}`}
              className={`h-2.5 w-2.5 rounded-full transition-colors ${
                index === dotIdx ? "bg-[#A3342D]" : "bg-[#E5E5DC]"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
