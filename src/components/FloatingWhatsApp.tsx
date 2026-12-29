"use client";

import { MessageCircle } from "lucide-react";
import { SITE_INFO } from "@/data/site";

export function FloatingWhatsApp() {
  return (
    <a
      href={SITE_INFO.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Pawparazzi on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 font-heading text-sm font-semibold text-white shadow-lg transition-transform hover:scale-105 hover:bg-[#1ebe5d]"
    >
      <MessageCircle className="h-5 w-5 fill-current" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
