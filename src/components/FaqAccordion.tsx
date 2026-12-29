"use client";

import { useState } from "react";
import { FAQS } from "@/data/site";

export interface FaqItem {
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items?: FaqItem[];
  maxWidthClass?: string;
}

export function FaqAccordion({
  items = FAQS,
  maxWidthClass = "max-w-[630px]",
}: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className={`mx-auto ${maxWidthClass} space-y-[10px]`}>
      {items.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={faq.question}
            className="overflow-hidden rounded-[10px] border border-[#FBCBA4] bg-white shadow-[0_0_6px_-1px_rgba(0,0,0,0.5)]"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className={`flex w-full items-center justify-between gap-4 px-[16px] py-[13px] text-left font-heading text-[17px] font-bold leading-[19px] text-[#A3342D] transition-colors duration-200 md:px-[18px] md:py-[15px] xl:px-[20px] xl:py-[18px] xl:text-[19px] ${
                isOpen ? "bg-[#F1E8DB]" : "bg-white"
              }`}
            >
              <span>{faq.question}</span>
              <span className="ml-[30px] shrink-0 text-[#A3342D]" aria-hidden="true">
                {isOpen ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 11 11"
                    width="11"
                    height="11"
                    fill="currentColor"
                  >
                    <rect y="4.7" width="11" height="1.6" />
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 11 11"
                    width="11"
                    height="11"
                    fill="currentColor"
                  >
                    <rect y="4.7" width="11" height="1.6" />
                    <rect x="4.7" width="1.6" height="11" />
                  </svg>
                )}
              </span>
            </button>

            <div
              className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <div className="bg-[#F1E8DB] px-[16px] pb-[16px] font-sans text-[15px] font-normal leading-[24px] text-black md:px-[20px] md:pb-[20px] xl:px-[20px] xl:pb-[20px] xl:pr-[60px]">
                  {faq.answer}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
