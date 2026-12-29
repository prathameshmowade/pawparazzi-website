"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Instagram } from "lucide-react";
import { PHOTOGRAPHY_GALLERY, SITE_INFO } from "@/data/site";

export function InstagramFeed() {
  const [mobilePage, setMobilePage] = useState(0);
  const feedPhotos = PHOTOGRAPHY_GALLERY.slice(0, 8);
  const totalMobilePages = Math.ceil(feedPhotos.length / 2);
  const mobilePair = feedPhotos.slice(mobilePage * 2, mobilePage * 2 + 2);

  return (
    <div>
      {/* Trustindex Instagram Profile Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border border-[#E5E5DC] bg-white p-4">
        <div className="flex items-center gap-3.5">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#A3342D] text-white">
            <Instagram className="h-5 w-5" />
          </div>
          <div>
            <p className="font-sans text-[15px] font-semibold text-black">
              pawparazzipetstore
            </p>
            <p className="font-sans text-[13px] text-[#86898C]">
              37 posts &nbsp;·&nbsp; 391 followers
            </p>
          </div>
        </div>
        <a
          href={SITE_INFO.instagramHref}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-[4px] bg-[#0095F6] px-4 py-1.5 font-sans text-[14px] font-semibold text-white transition-opacity hover:opacity-90"
        >
          Follow
        </a>
      </div>

      {/* Mobile: 1-column x 2-row tall 4:5 portrait slider (350x438 each) */}
      <div className="relative mt-4 md:hidden">
        <div className="grid grid-cols-1 gap-3">
          {mobilePair.map((photo) => (
            <a
              key={photo.src}
              href={SITE_INFO.instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-[4/5] overflow-hidden bg-[#F1E8DB]"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </a>
          ))}
        </div>

        <button
          type="button"
          onClick={() =>
            setMobilePage((p) => (p - 1 + totalMobilePages) % totalMobilePages)
          }
          aria-label="Previous Instagram posts"
          className="absolute left-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-black shadow"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => setMobilePage((p) => (p + 1) % totalMobilePages)}
          aria-label="Next Instagram posts"
          className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-black shadow"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* Tablet/Desktop: 2-col / 4-col grid */}
      <div className="mt-4 hidden grid-cols-2 gap-3 md:grid xl:grid-cols-4">
        {feedPhotos.map((photo) => (
          <a
            key={photo.src}
            href={SITE_INFO.instagramHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative aspect-square overflow-hidden bg-[#F1E8DB]"
          >
            <img
              src={photo.src}
              alt={photo.alt}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </a>
        ))}
      </div>
    </div>
  );
}
