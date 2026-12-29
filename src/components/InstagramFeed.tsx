"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Heart, Instagram, MessageCircle } from "lucide-react";
import { PHOTOGRAPHY_GALLERY, SITE_INFO } from "@/data/site";

export function InstagramFeed() {
  const [mobilePage, setMobilePage] = useState(0);
  const [desktopPage, setDesktopPage] = useState(0);
  const feedPhotos = PHOTOGRAPHY_GALLERY.slice(0, 8);
  const totalMobilePages = Math.ceil(feedPhotos.length / 2);
  const totalDesktopPages = Math.ceil(feedPhotos.length / 4);
  const mobilePair = feedPhotos.slice(mobilePage * 2, mobilePage * 2 + 2);
  const desktopFour = feedPhotos.slice(desktopPage * 4, desktopPage * 4 + 4);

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
            <p className="flex items-center gap-3 font-sans text-[13px] text-[#86898C]">
              <span>
                <strong className="font-semibold text-black">37</strong>posts
              </span>
              <span>
                <strong className="font-semibold text-black">391</strong>followers
              </span>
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
          {mobilePair.map((photo, idx) => (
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
              {idx === 0 && (
                <span className="absolute right-3 top-3 rounded-[10px] bg-black/60 px-2 py-0.5 font-sans text-[11px] font-medium text-white">
                  1/4
                </span>
              )}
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

      {/* Tablet & Desktop: 2-column x 2-row tall 4:5 portrait cards (~552x689 on 1440px) matching Trustindex widget */}
      <div className="relative mt-4 hidden md:block">
        <div className="grid grid-cols-2 gap-1.5">
          {desktopFour.map((photo, idx) => (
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
              {idx % 2 === 0 && (
                <span className="absolute right-3 top-3 rounded-[10px] bg-black/60 px-2.5 py-0.5 font-sans text-[12px] font-medium text-white">
                  1/4
                </span>
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/70 via-black/30 to-transparent px-4 pb-3 pt-8 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                <span className="font-sans text-[13px] font-medium">
                  pawparazzipetstore
                </span>
                <span className="flex items-center gap-3 font-sans text-[12px]">
                  <span className="inline-flex items-center gap-1">
                    <Heart className="h-3.5 w-3.5" /> 44
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MessageCircle className="h-3.5 w-3.5" /> 0
                  </span>
                </span>
              </div>
            </a>
          ))}
        </div>

        <button
          type="button"
          onClick={() =>
            setDesktopPage((p) => (p - 1 + totalDesktopPages) % totalDesktopPages)
          }
          aria-label="Previous Instagram posts"
          className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-black shadow transition-colors hover:bg-white"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => setDesktopPage((p) => (p + 1) % totalDesktopPages)}
          aria-label="Next Instagram posts"
          className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-black shadow transition-colors hover:bg-white"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
