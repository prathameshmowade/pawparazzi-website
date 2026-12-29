"use client";

import { ReactNode, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { TRANSFORMATION_IMAGES } from "@/data/site";

interface TransformationsGalleryProps {
  eyebrow?: string;
  heading?: ReactNode;
}

export function TransformationsGallery({
  eyebrow = "RESULTS & MOMENTS",
  heading = (
    <>
      Real pets. Real
      <br className="hidden xl:inline" /> transformations.
    </>
  ),
}: TransformationsGalleryProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = TRANSFORMATION_IMAGES.length;

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % total);
    }, 5000);
    return () => clearInterval(timer);
  }, [paused, total]);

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
    <section className="bg-white py-[50px] lg:py-[5vw]">
      <div className="p6-section-px text-center">
        <h2 className="mb-[10px] font-heading text-[13px] font-medium uppercase leading-[1em] tracking-[1px] text-[#A3342D] md:mb-[15px] md:text-[14px]">
          {eyebrow}
        </h2>
        <h2 className="font-heading text-[31px] font-medium leading-[1.13] text-[#A3342D] sm:text-[47px] sm:leading-[53.11px]">
          {heading}
        </h2>

        {/* Carousel Track */}
        <div
          className="relative mt-8"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Desktop: 3 sharp-corner portrait slides (351x527 ratio) */}
          <div className="hidden grid-cols-3 gap-[30px] md:grid">
            {desktopSlides.map((img, idx) => (
              <div key={`${img.src}-${idx}`} className="aspect-[2/3] overflow-hidden">
                <img
                  src={img.src}
                  alt={img.alt}
                  className="h-full w-full object-cover transition-opacity duration-500"
                />
              </div>
            ))}
          </div>

          {/* Mobile: 1 sharp-corner portrait slide */}
          <div className="md:hidden">
            <div className="aspect-[2/3] overflow-hidden">
              <img
                src={TRANSFORMATION_IMAGES[index].src}
                alt={TRANSFORMATION_IMAGES[index].alt}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Translucent Light Gray Arrows matching Elementor Swiper (25x25) */}
          <button
            type="button"
            onClick={prev}
            aria-label="Previous slide"
            className="absolute left-2.5 top-1/2 flex h-[25px] w-[25px] -translate-y-1/2 items-center justify-center p-0 text-white/90 drop-shadow transition-opacity hover:opacity-100"
          >
            <ChevronLeft className="h-[25px] w-[25px]" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next slide"
            className="absolute right-2.5 top-1/2 flex h-[25px] w-[25px] -translate-y-1/2 items-center justify-center p-0 text-white/90 drop-shadow transition-opacity hover:opacity-100"
          >
            <ChevronRight className="h-[25px] w-[25px]" />
          </button>
        </div>

        {/* Small 6px Black Pagination Dots */}
        <div className="mt-4 flex items-center justify-center gap-2">
          {TRANSFORMATION_IMAGES.map((img, dotIdx) => (
            <button
              key={img.src}
              type="button"
              onClick={() => setIndex(dotIdx)}
              aria-label={`Go to slide ${dotIdx + 1}`}
              className={`h-[6px] w-[6px] rounded-full transition-opacity ${
                index === dotIdx ? "bg-black opacity-100" : "bg-black opacity-20"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
