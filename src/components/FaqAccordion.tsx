"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQS } from "@/data/site";

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-[630px] space-y-3">
      {FAQS.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={faq.question}
            className={`overflow-hidden rounded-[10px] border border-[#FBCBA4] transition-colors ${
              isOpen ? "bg-[#F1E8DB]" : "bg-white"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-[16px] py-[13px] text-left font-heading text-[17px] font-bold leading-[19px] text-[#A3342D] md:px-[20px] md:py-[18px] md:text-[19px]"
            >
              <span>{faq.question}</span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-[#A3342D] transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-[16px] pb-[15px] font-sans text-[16px] font-normal leading-[26px] text-[#86898C] md:px-[20px] md:pb-[20px]">
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
